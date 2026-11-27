/* =====================================
   KAKUMA TALENTBRIDGE
   DEMO APPLICATION LOGIC
===================================== */

const $ = id => document.getElementById(id);


/* =====================================
   STORAGE
===================================== */

const STORAGE = {

    users: "kt_users_demo_v2",

    current: "kt_current_demo_v2"

};


function read(key, fallback) {

    try {

        return JSON.parse(localStorage.getItem(key)) ?? fallback;

    } catch {

        return fallback;

    }

}


function save(key, value) {

    localStorage.setItem(key, JSON.stringify(value));

}


function currentUser() {

    return read(STORAGE.current, null);

}


/* =====================================
   TOAST NOTIFICATIONS
===================================== */

let toastTimer;


function toast(message) {

    const element = $("toast");

    element.textContent = message;

    element.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        element.classList.remove("show");

    }, 2800);

}


/* =====================================
   SAFE TEXT
===================================== */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({

        "&": "&amp;",

        "<": "&lt;",

        ">": "&gt;",

        '"': "&quot;",

        "'": "&#39;"

    })[character]);

}


/* =====================================
   AUTHENTICATION
===================================== */

let authMode = "signup";


function openAuth(mode) {

    authMode = mode;

    $("authModal").classList.remove("hidden");

    $("tabSignup").classList.toggle(
        "selected",
        mode === "signup"
    );

    $("tabLogin").classList.toggle(
        "selected",
        mode === "login"
    );

    $("nameWrap").classList.toggle(
        "hidden",
        mode === "login"
    );

    $("name").required = mode === "signup";

    $("authTitle").textContent = mode === "signup"

        ? "Create your account"

        : "Welcome back";


    $("authDesc").textContent = mode === "signup"

        ? "Join the community and discover new possibilities."

        : "Log in to your TalentBridge demo account.";


    $("authSubmit").textContent = mode === "signup"

        ? "Create account"

        : "Log in";


    $("authMsg").textContent = "";

}


function closeModal(id) {

    $(id).classList.add("hidden");

}


/* UPDATE NAVIGATION BASED ON LOGIN */

function updateUser() {

    const user = currentUser();

    $("loginOpen").classList.toggle(
        "hidden",
        !!user
    );

    $("signupOpen").classList.toggle(
        "hidden",
        !!user
    );

    $("userArea").classList.toggle(
        "hidden",
        !user
    );


    if (user) {

        const firstName = escapeHTML(
            user.name.split(" ")[0]
        );

        $("userArea").innerHTML = `

            <button class="btn btn-login" id="logout">

                <i class="fa-solid fa-user"></i>

                ${firstName} · Log out

            </button>

        `;


        $("logout").onclick = logout;

    }

}


function logout() {

    localStorage.removeItem(STORAGE.current);

    updateUser();

    toast("You have logged out.");

}


/* REGISTER / LOGIN */

$("authForm").addEventListener("submit", event => {

    event.preventDefault();

    const email = $("email").value.trim().toLowerCase();

    const password = $("password").value;

    let users = read(STORAGE.users, []);


    if (password.length < 6) {

        $("authMsg").textContent =
            "Password must contain at least 6 characters.";

        return;

    }


    if (authMode === "signup") {

        const name = $("name").value.trim();


        if (!name) {

            $("authMsg").textContent = "Enter your full name.";

            return;

        }


        if (users.some(user => user.email === email)) {

            $("authMsg").textContent =
                "This email already exists. Please log in.";

            return;

        }


        const newUser = {

            id: Date.now(),

            name,

            email,

            password

        };


        users.push(newUser);

        save(STORAGE.users, users);


        save(STORAGE.current, {

            id: newUser.id,

            name: newUser.name,

            email: newUser.email

        });


        toast("Your demo account has been created.");

    } else {

        const user = users.find(item =>

            item.email === email &&

            item.password === password

        );


        if (!user) {

            $("authMsg").textContent =
                "Email or password is incorrect.";

            return;

        }


        save(STORAGE.current, {

            id: user.id,

            name: user.name,

            email: user.email

        });


        toast("Welcome back!");

    }


    closeModal("authModal");

    $("authForm").reset();

    updateUser();

});


/* AUTH BUTTONS */

$("loginOpen").onclick = () => openAuth("login");

$("signupOpen").onclick = () => openAuth("signup");

$("tabSignup").onclick = () => openAuth("signup");

$("tabLogin").onclick = () => openAuth("login");


$("start").onclick = () => {

    if (currentUser()) {

        $("opportunities").scrollIntoView({

            behavior: "smooth"

        });

        toast("Explore available opportunities.");

    } else {

        openAuth("signup");

    }

};


$("bottomStart").onclick = $("start").onclick;


/* =====================================
   MODAL CONTROLS
===================================== */

document.querySelectorAll("[data-close]").forEach(button => {

    button.addEventListener("click", () => {

        closeModal(button.dataset.close);

    });

});


document.querySelectorAll(".modal-overlay").forEach(modal => {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            closeModal(modal.id);

        }

    });

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        document.querySelectorAll(".modal-overlay").forEach(modal => {

            closeModal(modal.id);

        });

    }

});


/* =====================================
   OPPORTUNITY DATABASE
===================================== */

const opportunities = [

    {

        title: "Introduction to Web Development",

        type: "Training",

        area: "Technology",

        description:
            "A beginner learning pathway covering HTML, CSS, JavaScript and the fundamentals of building websites.",

        skills: "HTML, CSS, JavaScript",

        format: "Self-paced"

    },


    {

        title: "Community Digital Skills Mentor",

        type: "Mentorship",

        area: "Education",

        description:
            "Explore mentorship opportunities involving digital literacy, peer learning and community support.",

        skills: "Communication, Digital literacy",

        format: "Community-based"

    },


    {

        title: "Junior UI Design Practice",

        type: "Internship",

        area: "Creative",

        description:
            "A sample project-based placement concept to practise user interface design and accessible digital experiences.",

        skills: "Figma, Design",

        format: "Project-based"

    },


    {

        title: "Small Business Digital Basics",

        type: "Training",

        area: "Business",

        description:
            "Learn how digital tools can support business operations, online visibility and customer engagement.",

        skills: "Business, Digital literacy",

        format: "Learning pathway"

    },


    {

        title: "Remote Portfolio Challenge",

        type: "Remote work",

        area: "Technology",

        description:
            "A practical challenge to build, document and showcase a personal website or digital project.",

        skills: "HTML, Problem solving",

        format: "Remote practice"

    },


    {

        title: "Community Learning Volunteer",

        type: "Volunteering",

        area: "Community",

        description:
            "A sample opportunity to support community learning activities and knowledge-sharing initiatives.",

        skills: "Teaching, Teamwork",

        format: "Community-based"

    },


    {

        title: "Creative Media Skills Award",

        type: "Scholarship",

        area: "Creative",

        description:
            "A sample scholarship-style listing illustrating a possible creative learning support pathway.",

        skills: "Animation, Storytelling",

        format: "Learning support"

    },


    {

        title: "Career Readiness Peer Circle",

        type: "Mentorship",

        area: "Business",

        description:
            "A sample peer-learning activity focusing on CV development, communication and interview preparation.",

        skills: "Communication, CV writing",

        format: "Peer learning"

    },


    {

        title: "Introduction to Data and Spreadsheets",

        type: "Training",

        area: "Technology",

        description:
            "Explore spreadsheet fundamentals, data organization, formulas and basic data analysis.",

        skills: "Excel, Data",

        format: "Self-paced"

    }

];


/* =====================================
   DISPLAY OPPORTUNITIES
===================================== */

function renderOpportunities() {

    const query = $("search").value.toLowerCase().trim();

    const type = $("type").value;

    const area = $("area").value;


    const filtered = opportunities.filter(item => {

        const matchesSearch =

            !query ||

            [

                item.title,

                item.description,

                item.skills,

                item.type,

                item.area

            ]

            .join(" ")

            .toLowerCase()

            .includes(query);


        const matchesType =

            !type || item.type === type;


        const matchesArea =

            !area || item.area === area;


        return matchesSearch && matchesType && matchesArea;

    });


    $("count").textContent =

        `Showing ${filtered.length} of ${opportunities.length} sample opportunities. These are not live vacancies.`;


    if (filtered.length === 0) {

        $("cards").innerHTML = `

            <div class="empty-state">

                <i class="fa-solid fa-magnifying-glass"
                   style="font-size:25px;margin-bottom:12px;"></i>

                <h3>No opportunities found</h3>

                <p>Try another keyword or change your filters.</p>

            </div>

        `;

        return;

    }


    $("cards").innerHTML = filtered.map(item => {

        return `

            <article class="opportunity-card">

                <div class="op-meta">

                    <span class="op-type">

                        ${escapeHTML(item.type)}

                    </span>

                    <span class="op-area">

                        ${escapeHTML(item.area)}

                    </span>

                </div>


                <h3>

                    ${escapeHTML(item.title)}

                </h3>


                <p>

                    ${escapeHTML(item.description)}

                </p>


                <div class="op-footer">

                    <small>

                        ${escapeHTML(item.format)} · Sample

                    </small>

                    <button

                        type="button"

                        class="view-opportunity"

                        data-title="${escapeHTML(item.title)}"

                    >

                        View details →

                    </button>

                </div>

            </article>

        `;

    }).join("");

}


/* SEARCH EVENTS */

$("search").addEventListener(

    "input",

    renderOpportunities

);


$("type").addEventListener(

    "change",

    renderOpportunities

);


$("area").addEventListener(

    "change",

    renderOpportunities

);


/* RESET FILTERS */

$("clear").onclick = () => {

    $("search").value = "";

    $("type").value = "";

    $("area").value = "";

    renderOpportunities();

    toast("Filters have been cleared.");

};


/* OPPORTUNITY DETAILS */

$("cards").addEventListener("click", event => {

    const button = event.target.closest(".view-opportunity");

    if (!button) return;


    const item = opportunities.find(

        opportunity => opportunity.title === button.dataset.title

    );


    if (!item) return;


    alert(

        `${item.title}\n\n` +

        `${item.description}\n\n` +

        `Type: ${item.type}\n` +

        `Sector: ${item.area}\n` +

        `Skills: ${item.skills}\n` +

        `Format: ${item.format}\n\n` +

        `DEMONSTRATION DATA:\n` +

        `This is a sample listing, not a verified vacancy, ` +

        `paid role or confirmed programme.`

    );

});


/* =====================================
   CAREER ASSISTANT
===================================== */


/* GENERATE SUGGESTIONS */

function generateResponse(input) {

    const text = input.toLowerCase();

    const pathways = [];

    const suggestions = [];


    /* TECHNOLOGY */

    if (

        /cod|web|computer|tech|software|data|digital|excel|robot|it\b|programming/.test(text)

    ) {

        pathways.push(

            "Web Development",

            "IT Support and Digital Operations"

        );


        suggestions.push(

            "Start with HTML, CSS and JavaScript and build a small website.",

            "Practise solving practical technology problems.",

            "Document your projects and learning progress in a portfolio."

        );

    }


    /* EDUCATION */

    if (

        /teach|educat|learn|facilitat|communication|community|help|mentor/.test(text)

    ) {

        pathways.push(

            "Digital Learning Facilitator",

            "Community Training and Mentorship"

        );


        suggestions.push(

            "Prepare a short lesson or learning activity.",

            "Practise communication and facilitation skills.",

            "Gain experience through peer learning and volunteering."

        );

    }


    /* BUSINESS */

    if (

        /business|entrepreneur|organ|market|sell|finance|admin|management/.test(text)

    ) {

        pathways.push(

            "Small Business Digital Support",

            "Project and Administration Assistant"

        );


        suggestions.push(

            "Develop a simple business idea or business plan.",

            "Practise spreadsheets and digital marketing.",

            "Build examples of your work and project experience."

        );

    }


    /* CREATIVE */

    if (

        /design|creative|video|animat|art|media|graphic|photography/.test(text)

    ) {

        pathways.push(

            "Digital Content Creator",

            "Visual and UI Design"

        );


        suggestions.push(

            "Create practical design or media projects.",

            "Develop your visual storytelling skills.",

            "Build a portfolio showcasing your creative work."

        );

    }


    /* DEFAULT */

    if (pathways.length === 0) {

        pathways.push(

            "Explore a skills-first career pathway",

            "Beginner learning and professional development"

        );


        suggestions.push(

            "Identify activities you enjoy and skills you already have.",

            "Choose one beginner project related to your interests.",

            "Explore relevant training and mentorship opportunities."

        );

    }


    /* REMOVE DUPLICATES */

    const uniquePathways = [...new Set(pathways)];

    const uniqueSuggestions = [...new Set(suggestions)];


    return `

        <strong>Possible career pathways</strong>

        <br><br>

        ${uniquePathways.map(item =>

            `• ${escapeHTML(item)}`

        ).join("<br>")}


        <br><br>


        <strong>Recommended next steps</strong>

        <br><br>


        ${uniqueSuggestions.slice(0, 4).map((item, index) =>

            `${index + 1}. ${escapeHTML(item)}`

        ).join("<br><br>")}


        <br><br>


        <em>

            These are general keyword-based suggestions.
            They are not a formal career assessment or employment guarantee.

        </em>

    `;

}


/* ADD CHAT MESSAGE */

function addMessage(content, type) {

    const message = document.createElement("div");

    message.className = `chat-message ${type}-message`;


    if (type === "assistant") {

        message.innerHTML = content;

    } else {

        message.textContent = content;

    }


    $("messages").appendChild(message);


    $("messages").scrollTop =

        $("messages").scrollHeight;

}


/* SEND MESSAGE */

function sendMessage(text) {

    text = text.trim();

    if (!text) return;


    addMessage(text, "user");


    $("chatInput").value = "";


    setTimeout(() => {

        const response = generateResponse(text);

        addMessage(response, "assistant");

    }, 350);

}


/* CHAT FORM */

$("chatForm").addEventListener("submit", event => {

    event.preventDefault();

    sendMessage($("chatInput").value);

});


/* QUICK PROMPTS */

document.querySelectorAll("[data-prompt]").forEach(button => {

    button.addEventListener("click", () => {

        const prompt = button.dataset.prompt;

        sendMessage(prompt);


        $("assistant").scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

    });

});


/* =====================================
   MOBILE NAVIGATION
===================================== */

$("menuToggle").addEventListener("click", () => {

    const nav = $("navLinks");

    const isOpen = nav.classList.toggle("open");

    $("menuToggle").setAttribute(
        "aria-expanded",
        String(isOpen)
    );


    $("menuToggle").innerHTML = isOpen

        ? '<i class="fa-solid fa-xmark"></i>'

        : '<i class="fa-solid fa-bars"></i>';

});


/* CLOSE MOBILE MENU AFTER CLICKING */

$("navLinks").querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        $("navLinks").classList.remove("open");

        $("menuToggle").setAttribute("aria-expanded", "false");

        $("menuToggle").innerHTML =

            '<i class="fa-solid fa-bars"></i>';

    });

});


/* =====================================
   INITIALIZE APPLICATION
===================================== */

function initializeApp() {

    renderOpportunities();

    updateUser();

}


initializeApp();