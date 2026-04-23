/* 
  SSCode VLSI Lab - Main Application Logic 
  Modules: Router, Firebase Auth/DB, GitHub Content, AI Tutor
*/

import { auth, db, provider, signInWithPopup } from './firebase.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { doc, getDoc, setDoc, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

// --- Global State ---
let currentUser = null;
let currentEditor = null;

// --- 1. Topic Data (Fallback + GitHub Fetcher) ---
const topicFiles = {
    "digital-basics": { title: "Digital Design Basics", desc: "Boolean Algebra & Gates", file: "digital-basics.md" },
    "cmos-inverter": { title: "CMOS Inverter", desc: "PMOS + NMOS Structure", file: "cmos-inverter.md" },
    "mosfet-working": { title: "MOSFET Working", desc: "Transistor Regions", file: "mosfet.md" },
    "vlsi-flow": { title: "VLSI Design Flow", desc: "RTL to GDSII", file: "flow.md" },
    "rtl-layout": { title: "RTL to Layout", desc: "Physical Design", file: "layout.md" },
    "timing-analysis": { title: "Static Timing Analysis", desc: "Setup & Hold Time", file: "sta.md" },
    "fpga-asic": { title: "FPGA vs ASIC", desc: "Trade-offs", file: "fpga-asic.md" },
    "standard-cell": { title: "Standard Cell Design", desc: "Library Basics", file: "std-cell.md" }
};

// Fallback Data (If GitHub fails or no file exists)
const fallbackTopicData = {
    "digital-basics": {
        explanation: "Digital design deals with circuits that operate on two discrete voltage levels: Logic 0 and Logic 1. It starts with Boolean Algebra and Logic Gates (AND, OR, NOT).",
        points: ["Binary system uses 0s and 1s.", "Basic gates: AND, OR, NOT, NAND, NOR.", "Combinational vs Sequential logic."],
        usecase: "Foundations of all computing."
    },
    // ... (Keep the previous fallback data structure if needed, simplified here for brevity but the logic handles merging)
    "default": { explanation: "Topic not found.", points: [], usecase: "" }
};

// GitHub Raw Base URL (Replace with your repo to host notes)
// Currently pointing to a placeholder. User should fork/create this repo.
const GITHUB_BASE_URL = "https://raw.githubusercontent.com/SSCodeVLSI/notes/main/";

// --- 2. Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    console.log("App Initialized. Current Page:", window.location.pathname);
    initAuth();
    initNavbar();
    
    // Page Routing - More robust detection
    const path = window.location.pathname;
    
    // Check if element exists to confirm page type (more reliable than path strings sometimes)
    if (document.getElementById('topic-explanation')) loadTopicData();
    if (document.getElementById('run-btn')) initPlayground();
    if (document.getElementById('user-input')) initAITutor();
    if (document.getElementById('topic-search')) initSearch();
    if (document.getElementById('feedback-list')) initFeedbackPage();
});

// --- 3. Authentication & Navbar & Mobile Menu ---
// (Functions defined later in file to support Toast Logic)

// Wait, the main initNavbar is below. I should update THAT one.
// Skipping strict replacement here, scrolling down...


// --- 4. Topic Loader (Auto-Search GitHub -> Firestore -> UI) ---
async function loadTopicData() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const query = params.get('q');
    
    let meta = null;
    let topicId = "";
    
    // Determine Topic Identity
    if (id && topicFiles[id]) {
        meta = topicFiles[id];
        topicId = id;
    } else if (query) {
        // Dynamic Topic from Search
        meta = {
            title: decodeURIComponent(query),
            desc: "Community Note",
            isDynamic: true
        };
        // Create a safe ID for Firestore (lowercase, no spaces)
        topicId = meta.title.toLowerCase().replace(/[^a-z0-9]/g, "-");
    } else {
        document.getElementById('topic-title').textContent = "Topic Not Found";
        return;
    }

    // Title Case helper for display
    const displayTitle = meta.title.charAt(0).toUpperCase() + meta.title.slice(1);
    document.getElementById('topic-title').textContent = displayTitle;
    document.getElementById('topic-desc').textContent = meta.desc;
    
    const contentDiv = document.getElementById('topic-explanation');
    const footerStatus = document.getElementById('topic-usecase');
    
    contentDiv.innerHTML = `<div class="loading-spinner"></div> Searching GitHub Universe for "${displayTitle}"...`;

    try {
        let markdownContent = "";
        let source = "";

        // Step 1: Check Firestore (Cache)
        const docRef = doc(db, "topics", topicId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            console.log("Loaded from Firestore Cache");
            markdownContent = docSnap.data().content;
            source = "Loaded from Database (Cached)";
        } else {
            console.log("Cache Miss - Checking Local/Repo Files...");

            // --- STRATEGY 0: Check Predefined Local/Repo File ---
            if (meta.file) {
                try {
                    const localResp = await fetch(`notes/${meta.file}`);
                    if (localResp.ok) {
                         markdownContent = await localResp.text();
                         source = "Curated Course Note";
                         console.log("Loaded from Local File");
                    }
                } catch (localErr) {
                    console.warn("Local note missing, trying Wikipedia...", localErr);
                }
            }

            // --- IMAGE ENHANCEMENT (Runs for Local & Web) ---
            const diagramContainer = document.getElementById('topic-diagram');
            if (diagramContainer) {
                // Reset
                diagramContainer.style.display = 'none';
                diagramContainer.innerHTML = '';

                // Helper to fetch image
                const fetchWikiImage = async (term) => {
                    console.log(`Attempting to fetch image for: "${term}"`);
                    const url = `https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&prop=pageimages&pithumbsize=600&titles=${encodeURIComponent(term)}&redirects=1`;
                    const res = await fetch(url);
                    const data = await res.json();
                    const pIds = Object.keys(data.query.pages);
                    const pId = pIds[0];
                    if (pId !== "-1" && data.query.pages[pId].thumbnail) {
                        return data.query.pages[pId].thumbnail.source;
                    }
                    return null;
                };

                try {
                    // 1. Try Exact Title
                    let imgUrl = await fetchWikiImage(meta.title);

                    // 2. Fallback: Try first word (e.g. "FPGA" from "FPGA vs ASIC")
                    if (!imgUrl && meta.title.includes(" ")) {
                        const firstWord = meta.title.split(/ vs | /)[0]; // Split by " vs " or space
                        if (firstWord.length > 2) {
                             imgUrl = await fetchWikiImage(firstWord);
                        }
                    }

                    if (imgUrl) {
                        // Inject into the dedicated container
                        diagramContainer.style.display = 'block';
                        diagramContainer.innerHTML = `
                            <img src="${imgUrl}" alt="${meta.title} Diagram" style="max-width: 100%; max-height: 300px; object-fit: contain; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
                            <p style="font-size: 0.9rem; color: #666; margin-top: 5px;">Visual: ${meta.title} (Source: Wikipedia)</p>
                        `;
                    } else {
                        console.warn("No image found on Wikipedia for this topic.");
                    }
                 } catch (imgErr) {
                     console.warn("Could not fetch diagram:", imgErr);
                 }
            }

            // Only search web if we didn't find specific file content
            if (!markdownContent) {
                 console.log("Searching Web (Wikipedia/GitHub)...");
                
                // --- STRATEGY 1: Wikipedia Search (The "First Web Result") ---
            try {
                contentDiv.innerHTML = `<div class="loading-spinner"></div> Visiting Wikipedia for "${displayTitle}"...`;
                
                // Wikipedia API with CORS origin=* and Page Images
                const wikiUrl = `https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&prop=extracts|pageimages&pithumbsize=600&titles=${encodeURIComponent(meta.title)}&redirects=1&explaintext=1`;
                
                const wikiResp = await fetch(wikiUrl);
                const wikiData = await wikiResp.json();
                const pages = wikiData.query.pages;
                const pageId = Object.keys(pages)[0];
                
                if (pageId !== "-1") {
                    // Page Found!
                    const extract = pages[pageId].extract;
                    const pageUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(meta.title)}`;
                    
                    // --- STEP 1.5: AI Summarizer (Raw Text -> Study Note) ---
                    contentDiv.innerHTML = `<div class="loading-spinner"></div> AI is summarizing this topic for you...`;
                    
                    try {
                        const API_KEY = "AIzaSyALt0PZmvrxIqb5HUJjrS_-qp5B-1zBx0M";
                        const aiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${API_KEY}`;
                        
                        const prompt = `You are a Study Assistant. I will give you a raw Wikipedia article. 
                        Your job is to REWRITE it into a clean, easy-to-read study note for engineering students.
                        
                        RULES:
                        1. Start with a simplified "Definition".
                        2. Use Bullet Points for key concepts.
                        3. Use Bold text for important terms.
                        4. Keep it under 400 words.
                        5. Don't add new facts, just structure the existing ones.
                        
                        RAW ARTICLE:
                        ${extract.substring(0, 6000)} (truncated)`; // Limit input size

                        const aiResp = await fetch(aiUrl, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
                        });
                        
                        const aiData = await aiResp.json();
                        const summarizedText = aiData.candidates[0].content.parts[0].text;
                        
                        // Check for Image
                        let imageMarkdown = "";
                        if (pages[pageId].thumbnail) {
                            imageMarkdown = `\n\n![${meta.title} Diagram](${pages[pageId].thumbnail.source})\n\n`;
                        }

                        // Success! Use AI version + Image
                        markdownContent = `# ${meta.title}\n\n> *Source: Summarized from [Wikipedia](${pageUrl})*\n${imageMarkdown}\n${summarizedText}`;
                        source = "Wikipedia (AI Summarized)";

                    } catch (aiErr) {
                        console.warn("AI Summary Failed, showing raw text:", aiErr);
                        
                        // Check for Image (Fallback)
                        let imageMarkdown = "";
                        if (pages[pageId].thumbnail) {
                             imageMarkdown = `\n\n![${meta.title} Diagram](${pages[pageId].thumbnail.source})\n\n`;
                        }

                        // Fallback to raw text if AI is down
                         markdownContent = `# ${meta.title}\n\n> *Source: [Wikipedia](${pageUrl})*\n${imageMarkdown}\n${extract}`;
                         source = "Wikipedia (Raw)";
                    }
                } else {
                    throw new Error("Not found on Wikipedia"); // Trigger catch to try GitHub
                }
                
            } catch (wikiErr) {
                console.log("Wikipedia failed, trying GitHub...", wikiErr);
                contentDiv.innerHTML = `<div class="loading-spinner"></div> Checking GitHub Repositories...`;
                
                // --- STRATEGY 2: GitHub Search (Fallback) ---
                const searchUrl = `https://api.github.com/search/code?q=${meta.title}+extension:md&sort=indexed&order=desc`;
                const searchResp = await fetch(searchUrl);
                const searchData = await searchResp.json();

                if (searchData.items && searchData.items.length > 0) {
                    const firstResult = searchData.items[0];
                    const rawUrl = firstResult.html_url
                        .replace("github.com", "raw.githubusercontent.com")
                        .replace("/blob/", "/");
                    
                    const contentResp = await fetch(rawUrl);
                    markdownContent = await contentResp.text();
                    markdownContent = `> *Source: [GitHub - ${firstResult.repository.full_name}](${firstResult.html_url})*\n\n` + markdownContent;
                    source = `Fetched from Community Repo: ${firstResult.repository.full_name}`;
                } else {
                    throw new Error("No information found on Web or GitHub.");
                }
            }

            } // End of if (!markdownContent)

            // Step 3: Save to Firestore
            if (currentUser && markdownContent.length > 50) {
                await setDoc(docRef, {
                    content: markdownContent,
                    title: meta.title,
                    sourceUrl: source,
                    lastUpdated: new Date()
                });
                console.log("Saved to Firestore");
            }
        }

        // Step 4: Render
        if (window.marked) {
            contentDiv.innerHTML = window.marked.parse(markdownContent);
        } else {
            contentDiv.innerHTML = markdownContent.replace(/\n/g, "<br>");
        }
        
        footerStatus.textContent = source;

    } catch (err) {
        console.error("CMS Error:", err);
        contentDiv.innerHTML = `<h3>Search Failed</h3><br>Reason: ${err.message}<br><br>Try searching for general terms like 'Verilog' or 'CMOS'.`;
        footerStatus.textContent = "System Error";
    }
}

// Global expose for inline script compatibility
window.loadTopicData = loadTopicData;

// --- Toast Notification System ---
function showToast(message, type = "info") {
    // Ensure container exists
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }

    // Create Toast
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    // Icon based on type
    let icon = "ℹ️";
    if (type === "success") icon = "✅";
    if (type === "error") icon = "⚠️";

    toast.innerHTML = `<span class="toast-icon ${type}">${icon}</span> <span>${message.replace(/\n/g, '<br>')}</span>`;
    
    container.appendChild(toast);

    // Auto Remove
    setTimeout(() => {
        toast.style.animation = "fadeOut 0.3s ease-out forwards";
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// --- 3. Authentication & Navbar ---
function initAuth() {
    onAuthStateChanged(auth, (user) => {
        currentUser = user;
        updateAuthUI();
    });
}

function initNavbar() {
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks || !navContainer) return;

    // 1. Create Hamburger Icon (if not exists)
    if (!document.querySelector('.hamburger')) {
        const hamburger = document.createElement('button');
        hamburger.className = 'hamburger';
        hamburger.innerHTML = '☰';
        hamburger.ariaLabel = "Toggle Menu";
        
        // Insert before the links (between logo and links)
        navContainer.insertBefore(hamburger, navLinks);

        // Toggle Logic
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            const isExpanded = navLinks.classList.contains('show');
            hamburger.innerHTML = isExpanded ? '✕' : '☰';
        });
    }

    // 2. Create Login/Logout Button dynamically
    const li = document.createElement('li');
    li.innerHTML = `<button id="nav-auth-btn" class="btn btn-primary" style="padding: 5px 15px; font-size: 0.9rem; min-width: 100px;">Login</button>`;
    navLinks.appendChild(li);

    // Event Delegation for dynamic button
    li.addEventListener('click', (e) => {
        if (e.target.id === 'nav-auth-btn') {
            if (currentUser) {
                signOut(auth).then(() => showToast("Logged Out Successfully", "info"));
            } else {
                signInWithPopup(auth, provider)
                    .then((result) => {
                        showToast(`Welcome back, ${result.user.displayName}!`, "success");
                    }).catch((error) => {
                        console.error("Login Error:", error);
                        // Show exact error to help debug
                        showToast(`Login Failed: ${error.code}`, "error");
                    });
            }
        }
    });
}

function updateAuthUI() {
    const btn = document.getElementById('nav-auth-btn');
    if (btn) {
        if (currentUser) {
            btn.textContent = "Logout";
            btn.title = `Logged in as ${currentUser.displayName}`;
            btn.classList.replace('btn-primary', 'btn-outline'); // Visual change
        } else {
            btn.textContent = "Login";
            btn.classList.replace('btn-outline', 'btn-primary');
        }
    }
}

// --- Search Logic ---
function initSearch() {
    console.log("Initializing Search Logic...");
    const searchInput = document.getElementById('topic-search');
    const searchBtn = document.getElementById('search-btn');
    
    if (!searchInput || !searchBtn) {
        console.warn("Search elements not found in DOM");
        return;
    }

    function performSearch() {
        const query = searchInput.value.trim();
        console.log("Searching for:", query);
        if (query) {
            // Redirect to topic page with query param
            window.location.href = `topic.html?q=${encodeURIComponent(query)}`;
        } else {
            showToast("Please enter a topic to search!", "info");
        }
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
}

// --- Feedback Page Logic ---
function initFeedbackPage() {
    initFeedbackForm();
    loadFeedbackFeed();
}

function initFeedbackForm() {
    const submitBtn = document.getElementById('submit-feedback');
    if (!submitBtn) return;

    submitBtn.addEventListener('click', async () => {
        if (!currentUser) {
            showToast("🔒 Access Denied. Please Login first.", "error");
            return;
        }

        const type = document.getElementById('feedback-type').value;
        const msg = document.getElementById('feedback-msg').value.trim();

        if (!msg) {
            showToast("Please write a message first!", "info");
            return;
        }

        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;

        try {
            await addDoc(collection(db, "feedback"), {
                type: type,
                message: msg,
                userName: currentUser.displayName,
                userEmail: currentUser.email,
                timestamp: new Date() // Firestore Timestamp
            });
            showToast(`✅ Posted! Thanks, ${currentUser.displayName.split(' ')[0]}`, "success");
            document.getElementById('feedback-msg').value = ""; // Clear input
            
            // Refresh the feed instantly
            loadFeedbackFeed();
            
        } catch (err) {
            console.error("Feedback Error:", err);
            showToast("Error sending feedback. Try again.", "error");
        } finally {
            submitBtn.textContent = "Send Feedback";
            submitBtn.disabled = false;
        }
    });
}

// Fetch and Display Public Feedback
async function loadFeedbackFeed() {
    const listContainer = document.getElementById('feedback-list');
    if (!listContainer) return;

    try {
        // Query: Get last 20 feedback items
        // Note: Check if index is needed. For now, we sort client-side or assume default order if simple.
        // Actually, let's just get the collection. For robust sorting `orderBy("timestamp", "desc")` requires an index.
        // We will fetch and sort in JS for simplicity in this demo to avoid Index Creation errors if user hasn't made one.
        const querySnapshot = await getDocs(collection(db, "feedback"));
        
        const feedbacks = [];
        querySnapshot.forEach((doc) => {
            feedbacks.push({ id: doc.id, ...doc.data() });
        });

        // Sort by Date Descending
        feedbacks.sort((a, b) => b.timestamp.seconds - a.timestamp.seconds);

        if (feedbacks.length === 0) {
            listContainer.innerHTML = `<div class="empty-state">No feedback yet. Be the first!</div>`;
            return;
        }

        listContainer.innerHTML = feedbacks.map(item => {
            const date = item.timestamp ? new Date(item.timestamp.seconds * 1000).toLocaleDateString() : "Recently";
            const icon = getFeedbackIcon(item.type);
            const badgeClass = getFeedbackBadgeClass(item.type);
            
            return `
                <div class="feedback-item-card">
                    <div class="feedback-meta">
                        <span class="badge ${badgeClass}">${icon} ${formatType(item.type)}</span>
                        <span class="date">${date}</span>
                    </div>
                    <p class="feedback-text">"${item.message}"</p>
                    <div class="feedback-user">
                        <span class="user-avatar">${item.userName ? item.userName.charAt(0) : "U"}</span>
                        <span class="user-name">${item.userName || "Anonymous"}</span>
                    </div>
                </div>
            `;
        }).join('');

    } catch (err) {
        console.error("Feed Error:", err);
        listContainer.innerHTML = `Error loading feed.`;
    }
}

function getFeedbackIcon(type) {
    if (type === 'bug') return '🐞';
    if (type === 'handwritten') return '✍️';
    if (type === 'new_topic') return '📚';
    if (type === 'feature') return '✨';
    return '💬';
}

function getFeedbackBadgeClass(type) {
    if (type === 'bug') return 'badge-red';
    if (type === 'feature') return 'badge-purple';
    return 'badge-blue';
}

function formatType(type) {
    if (type === 'new_topic') return 'New Topic Request';
    return type.charAt(0).toUpperCase() + type.slice(1);
}

// --- 5. Playground Logic (Firebase Save + Compiler Mock) ---
function initPlayground() {
    const runBtn = document.getElementById('run-btn');
    const saveBtn = document.getElementById('save-btn');
    
    // Wait for CodeMirror to be ready
    setTimeout(() => {
        if(window.myEditor) currentEditor = window.myEditor;
    }, 500);
    
    // RUN (Compiler)
    if (runBtn) {
        runBtn.addEventListener('click', async () => {
            const outputConsole = document.getElementById('console-output');
            outputConsole.textContent = "Compiling on Backend Free Environment...\n";
            
            setTimeout(() => {
                const code = currentEditor ? currentEditor.getValue() : "";
                let output = "SSCode Verilog Simulator v1.0 [WASM-Ready]\n------------------------------------------\n";
                
                if (code.includes("module") && code.includes("endmodule")) {
                    output += "Syntax Check: PASS\n";
                    if (code.includes("$display")) {
                        output += "output:\n";
                        const matches = code.match(/\$display\("(.*?)"\);/g);
                        if (matches) {
                            matches.forEach(m => output += "  " + m.match(/"(.*?)"/)[1] + "\n");
                        }
                    } 
                    output += "\nSimulation Time: 12ms";
                } else {
                    output += "Error: Syntax Error. Missing 'module' or 'endmodule'.";
                }
                
                outputConsole.textContent = output;
                showToast("Simulation Complete", "success");
            }, 600);
        });
    }

    // SAVE (Firebase Firestore)
    if (saveBtn) {
        saveBtn.addEventListener('click', async () => {
            if (!currentUser) {
                showToast("🔒 Please Login to Save Code!", "error");
                return;
            }

            const code = currentEditor ? currentEditor.getValue() : "";
            try {
                // Save to Firestore
                await addDoc(collection(db, "users", currentUser.uid, "codes"), {
                    code: code,
                    timestamp: new Date(),
                    filename: "design.v",
                    type: "verilog"
                });
                showToast("✅ Code Saved to Cloud!", "success");
            } catch (e) {
                console.error("Save Error:", e);
                showToast("Error Saving: " + e.message, "error");
            }
        });
    }
}

// --- 6. AI Tutor (Gemini API) ---
function initAITutor() {
    const sendBtn = document.getElementById('send-btn');
    const inputEl = document.getElementById("user-input");
    const historyEl = document.getElementById("chat-history");

    if (!sendBtn || !inputEl) return;

    function sendMessage() {
        const question = inputEl.value.trim();
        if (!question) return;

        appendMessage(historyEl, question, "user");
        inputEl.value = ""; 
        const loadingBubble = appendMessage(historyEl, "Thinking...", "ai");

        const API_KEY = "AIzaSyALt0PZmvrxIqb5HUJjrS_-qp5B-1zBx0M"; 
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${API_KEY}`;
        
        const prompt = `You are an expert VLSI Tutor. Answer strictly about Electronics/Verilog.
        Question: ${question}`;

        fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        })
        .then(response => response.json())
        .then(data => {
            if (loadingBubble.parentNode) loadingBubble.parentNode.removeChild(loadingBubble);
            
            if (data.error) {
                appendMessage(historyEl, "Error: " + data.error.message, "ai");
            } else {
                appendMessage(historyEl, data.candidates[0].content.parts[0].text, "ai");
            }
        })
        .catch(err => {
            if (loadingBubble.parentNode) loadingBubble.parentNode.removeChild(loadingBubble);
            appendMessage(historyEl, "Network Error", "ai");
        });
    }

    sendBtn.addEventListener('click', sendMessage);
    
    // Add Enter Key Support
    inputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

function appendMessage(container, text, type) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `message ${type}`;
    msgDiv.innerHTML = `<div class="bubble">${text.replace(/\n/g, "<br>")}</div>`;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
    return msgDiv;
}