import React, { useEffect, useState } from "react";
import "./Community.css";

const membersData = [
  {
    id: 1,
    name: "Aarav Menon",
    role: "Books & Learning",
    location: "Adyar",
    initials: "AM",
    color: "mint",
    interests: ["Books", "Education"],
    online: true,
  },
  {
    id: 2,
    name: "Diya Sharma",
    role: "Clothing Exchange",
    location: "Velachery",
    initials: "DS",
    color: "peach",
    interests: ["Clothing", "Reuse"],
    online: true,
  },
  {
    id: 3,
    name: "Kabir Raman",
    role: "Tools & Repair",
    location: "Guindy",
    initials: "KR",
    color: "lavender",
    interests: ["Tools", "Repair"],
    online: false,
  },
  {
    id: 4,
    name: "Meera Iyer",
    role: "Food Support",
    location: "Mylapore",
    initials: "MI",
    color: "sky",
    interests: ["Food", "Volunteering"],
    online: true,
  },
  {
    id: 5,
    name: "Ishaan Das",
    role: "Sports Equipment",
    location: "T Nagar",
    initials: "ID",
    color: "yellow",
    interests: ["Sports", "Community"],
    online: false,
  },
  {
    id: 6,
    name: "Nila Joseph",
    role: "Kids & Family",
    location: "Anna Nagar",
    initials: "NJ",
    color: "rose",
    interests: ["Toys", "Families"],
    online: true,
  },
];

const groupsData = [
  {
    id: 1,
    name: "Book Loop",
    description: "Share books and learning materials.",
    members: 248,
    icon: "📚",
  },
  {
    id: 2,
    name: "Repair & Reuse",
    description: "Share tools and repair knowledge.",
    members: 126,
    icon: "🛠️",
  },
  {
    id: 3,
    name: "Neighbourhood Pantry",
    description: "Connect through food sharing.",
    members: 184,
    icon: "🥗",
  },
];

const activitiesData = [
  {
    id: 1,
    name: "Meera Iyer",
    action: "shared an update",
    time: "12 minutes ago",
    text: "We have extra vegetable kits available this evening. Please contact me if you need one.",
    likes: 8,
    avatar: "MI",
  },
  {
    id: 2,
    name: "Aarav Menon",
    action: "joined Book Loop",
    time: "1 hour ago",
    text: "Happy to share my engineering textbooks with students who need them.",
    likes: 14,
    avatar: "AM",
  },
  {
    id: 3,
    name: "Kabir Raman",
    action: "posted a community tip",
    time: "3 hours ago",
    text: "Borrowing tools instead of purchasing rarely used items helps reduce waste.",
    likes: 21,
    avatar: "KR",
  },
];

const testimonialsData = [
  {
    quote: "LIFELOOP helped me find neighbours who are always willing to share.",
    name: "Meera Iyer",
    role: "Food Support Volunteer",
  },
  {
    quote: "I repaired more items and bought fewer tools after joining the community.",
    name: "Kabir Raman",
    role: "Repair & Reuse Member",
  },
  {
    quote: "My unused textbooks are now reaching students in our neighbourhood.",
    name: "Aarav Menon",
    role: "Book Loop Member",
  },
];

const eventsData = [
  { id: 1, day: "18", month: "DEC", title: "Neighbourhood Repair Café", place: "Guindy Community Hall", type: "Workshop", joined: false },
  { id: 2, day: "21", month: "DEC", title: "Weekend Food Sharing Drive", place: "Mylapore Market", type: "Volunteer", joined: false },
  { id: 3, day: "24", month: "DEC", title: "Children's Book Swap", place: "Anna Nagar Park", type: "Meetup", joined: false },
];

const helpRequestsData = [
  { id: 1, title: "Need help moving study tables", area: "Adyar", urgency: "High", replies: 8, owner: "Aarav Menon" },
  { id: 2, title: "Looking for a sewing volunteer", area: "Velachery", urgency: "Medium", replies: 5, owner: "Diya Sharma" },
  { id: 3, title: "Food kits for three families", area: "Mylapore", urgency: "High", replies: 12, owner: "Meera Iyer" },
];

const forumTopicsData = [
  { id: 1, title: "Where can I donate gently used toys?", author: "Nila Joseph", replies: 18, category: "Questions" },
  { id: 2, title: "Starting a tool-lending circle in Guindy", author: "Kabir Raman", replies: 24, category: "Groups" },
  { id: 3, title: "Clean-up drive report and photos", author: "Ishaan Das", replies: 31, category: "Announcements" },
];

const directoryData = [
  { name: "Guindy Repair Shed", type: "Repair Facility", area: "Guindy", status: "Open" },
  { name: "Mylapore Community Kitchen", type: "Food Support", area: "Mylapore", status: "Open" },
  { name: "Adyar Learning Corner", type: "Learning", area: "Adyar", status: "Open" },
];

function Community() {
  const [activeTab, setActiveTab] = useState("Discover");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [members, setMembers] = useState(membersData);
  const [groups, setGroups] = useState(groupsData);
  const [activities, setActivities] = useState(activitiesData);
  const [liked, setLiked] = useState([]);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "Aarav Menon",
      text: "Hello! I have some books available for sharing.",
      own: false,
    },
    {
      sender: "You",
      text: "That sounds great. Thank you!",
      own: true,
    },
  ]);
  const [notification, setNotification] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [showTour, setShowTour] = useState(true);
  const [tourStep, setTourStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(3);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [statValues, setStatValues] = useState([0, 0, 0, 0]);
  const [events, setEvents] = useState(eventsData);
  const [helpRequests, setHelpRequests] = useState(helpRequestsData);
  const [forumTopics, setForumTopics] = useState(forumTopicsData);
  const [pollVotes, setPollVotes] = useState({ option: null, results: [42, 27, 31] });
  const [selectedMember, setSelectedMember] = useState(null);
  const [following, setFollowing] = useState([]);
  const [inviteLink, setInviteLink] = useState("lifeloop.app/community/invite/Adyar");

  useEffect(() => {
    const targets = [1280, 36, 4.8, 950];
    const started = performance.now();
    const duration = 1400;

    const animate = (time) => {
      const progress = Math.min((time - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setStatValues(
        targets.map((target, index) =>
          index === 2 ? Number((target * eased).toFixed(1)) : Math.round(target * eased),
        ),
      );
      if (progress < 1) requestAnimationFrame(animate);
    };

    const frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
      setShowTop(window.scrollY > 500);
    };
    const onMouseMove = (event) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMouseMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".community-card, .group-card, .member-card").forEach((item) => {
      item.classList.add("scroll-reveal");
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, [activeTab, loading]);

  const showNotice = (text) => {
    setNotification(text);
    window.setTimeout(() => setNotification(""), 2500);
  };

  const playTone = () => {
    try {
      const audio = new AudioContext();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.frequency.value = 620;
      gain.gain.setValueAtTime(0.06, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.12);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.12);
    } catch {
      // Sound is an optional enhancement.
    }
  };

  const switchTab = (tab) => {
    setLoading(true);
    window.setTimeout(() => {
      setActiveTab(tab);
      setLoading(false);
      if (tab === "Messages") setUnread(0);
    }, 420);
  };

  const tiltCard = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
    const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -8;
    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };

  const resetTilt = (event) => {
    event.currentTarget.style.transform = "";
  };

  const toggleEvent = (id) => {
    setEvents((previous) =>
      previous.map((event) =>
        event.id === id ? { ...event, joined: !event.joined } : event,
      ),
    );
    const event = events.find((item) => item.id === id);
    showNotice(event?.joined ? "Event registration cancelled." : "Registered for the community event!");
    playTone();
  };

  const respondToHelp = (id) => {
    setHelpRequests((previous) =>
      previous.map((request) =>
        request.id === id ? { ...request, replies: request.replies + 1 } : request,
      ),
    );
    showNotice("Your support response was added!");
    playTone();
  };

  const toggleFollow = (name) => {
    setFollowing((previous) =>
      previous.includes(name)
        ? previous.filter((item) => item !== name)
        : [...previous, name],
    );
  };

  const voteInPoll = (index) => {
    setPollVotes((previous) => {
      const results = [...previous.results];
      if (previous.option !== null) results[previous.option] -= 1;
      results[index] += 1;
      return { option: index, results };
    });
    showNotice("Your community vote was recorded!");
  };

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      showNotice("Neighbour invitation link copied!");
    } catch {
      showNotice("Invite link ready to share.");
    }
  };

  const sharePage = async () => {
    const shareData = {
      title: "LIFELOOP Community",
      text: "Join the LIFELOOP community and share resources.",
      url: window.location.href,
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else await navigator.clipboard.writeText(window.location.href);
      showNotice("Community page ready to share!");
      playTone();
    } catch {
      showNotice("Sharing cancelled.");
    }
  };

  const moveHero = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    event.currentTarget.style.setProperty("--pointer-x", `${x}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${y}%`);
  };

  const resetHero = (event) => {
    event.currentTarget.style.setProperty("--pointer-x", "72%");
    event.currentTarget.style.setProperty("--pointer-y", "35%");
  };

  const filteredMembers = members.filter((member) => {
    const query = search.toLowerCase();

    const matchesSearch =
      member.name.toLowerCase().includes(query) ||
      member.location.toLowerCase().includes(query) ||
      member.role.toLowerCase().includes(query);

    const matchesCategory =
      category === "All" || member.interests.includes(category);

    return matchesSearch && matchesCategory;
  });

  const connectMember = (name) => {
    showNotice(`Connection request sent to ${name}!`);
    playTone();
  };

  const toggleGroup = (id) => {
    const nextGroup = groups.find((group) => group.id === id);
    if (nextGroup && !nextGroup.joined) {
      setConfetti(
        Array.from({ length: 24 }, (_, index) => ({
          id: `${Date.now()}-${index}`,
          left: `${10 + Math.random() * 80}%`,
          delay: `${Math.random() * 0.35}s`,
          color: ["#247b61", "#f0d98f", "#d8c9ee", "#f1c4a8"][index % 4],
        })),
      );
      window.setTimeout(() => setConfetti([]), 1600);
    }
    setGroups((previous) =>
      previous.map((group) =>
        group.id === id
          ? {
              ...group,
              joined: !group.joined,
              members: group.members + (group.joined ? -1 : 1),
            }
          : group,
      ),
    );
    playTone();
  };

  const toggleLike = (id) => {
    setLiked((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
    playTone();
  };

  const postUpdate = () => {
    const newActivity = {
      id: Date.now(),
      name: "You",
      action: "shared a community update",
      time: "Just now",
      text: "Happy to be part of LIFELOOP! Let's share resources and help our community.",
      likes: 0,
      avatar: "YO",
    };

    setActivities((previous) => [newActivity, ...previous]);

    showNotice("Community update posted!");
  };

  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    setMessages((previous) => [
      ...previous,
      {
        sender: "You",
        text: message,
        own: true,
      },
    ]);

    setMessage("");
    setTyping(true);
    window.setTimeout(() => setTyping(false), 1800);
    playTone();
  };

  return (
    <div className={`community-page${darkMode ? " dark-mode" : ""}`}>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div
        className="cursor-glow"
        style={{ transform: `translate(${cursor.x - 90}px, ${cursor.y - 90}px)` }}
      />
      {confetti.map((piece) => (
        <i
          key={piece.id}
          className="confetti-piece"
          style={{ left: piece.left, animationDelay: piece.delay, background: piece.color }}
        />
      ))}
      {/* NAVBAR */}

      <nav className="community-navbar">
        <div className="community-logo">
          <span>↻</span>
          <div>
            LIFELOOP
            <small>RESOURCE EXCHANGE NETWORK</small>
          </div>
        </div>

        <div className="community-nav-links">
          <a href="/">Home</a>
          <a href="/explore">Explore</a>
          <a href="/donation">Donations</a>
          <a href="/community" className="active">
            Community
          </a>
        </div>

        <div className="navbar-actions">
          <button
            className="theme-button"
            aria-label="Toggle theme"
            onClick={() => setDarkMode((previous) => !previous)}
          >
            {darkMode ? "☀" : "☾"}
          </button>
          <button
            className="share-button"
            aria-label="Share community page"
            onClick={sharePage}
          >
            ↗
          </button>
          <button
            className="notification-button"
            onClick={() => showNotice("You are all caught up!")}
          >
            ♧
            {unread > 0 && <span className="notification-badge">{unread}</span>}
          </button>
        </div>
      </nav>

      {/* HERO */}

      <section
        className="community-hero"
        onMouseMove={moveHero}
        onMouseLeave={resetHero}
      >
        <div className="hero-particles" aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => (
            <i key={index} style={{ "--particle-index": index }} />
          ))}
        </div>
        <div className="hero-content">
          <span className="hero-label">✳ YOUR NEIGHBOURHOOD, CONNECTED</span>

          <h1>
            Good things happen
            <br />
            <span>when we connect.</span>
          </h1>

          <p>
            Meet people, share resources, discover communities and build
            meaningful relationships with people around you.
          </p>

          <button
            className="primary-button"
            onClick={() => switchTab("Members")}
          >
            Find Your Community →
          </button>
        </div>

        <div className="hero-art">
          <div className="hero-circle">
            <span>↻</span>
            <strong>Share More</strong>
          </div>

          <div className="floating-avatar avatar-one">AM</div>
          <div className="floating-avatar avatar-two">DS</div>
          <div className="floating-avatar avatar-three">MI</div>
          <div className="floating-avatar avatar-four">KR</div>

          <div className="hero-note">
            One Community.
            <br />A Thousand Possibilities.
            <span className="nearby-status"><i /> 12 people nearby</span>
          </div>
        </div>
      </section>

      {/* STATISTICS */}

      <section className="community-stats">
        <div>
          <h2>{statValues[0].toLocaleString()}+</h2>
          <p>Community Members</p>
        </div>

        <div>
          <h2>{statValues[1]}</h2>
          <p>Active Groups</p>
        </div>

        <div>
          <h2>{statValues[2].toFixed(1)}/5</h2>
          <p>Community Rating</p>
        </div>

        <div>
          <h2>{statValues[3].toLocaleString()}+</h2>
          <p>Connections Made</p>
        </div>
      </section>

      {/* MAIN COMMUNITY */}

      <section className="community-main">
        <div className="section-heading">
          <div>
            <span className="section-label">COMMUNITY HUB</span>

            <h2>
              Find Your <span>Circle.</span>
            </h2>
          </div>

          <p>
            Connect with people who believe
            <br />
            in sharing and helping others.
          </p>
        </div>

        {/* TABS */}

        <div className="community-tabs">
          {["Discover", "Members", "Groups", "Map", "Events", "Help", "Forum", "Directory", "Polls", "Messages"].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "tab-active" : ""}
              onClick={() => switchTab(tab)}
              onMouseEnter={playTone}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="content-skeleton" aria-label="Loading content">
            <div className="skeleton-card" />
            <div className="skeleton-card" />
            <div className="skeleton-card" />
          </div>
        ) : (
          <>

        {/* DISCOVER */}

        {activeTab === "Discover" && (
          <div className="discover-layout">
            <div className="discover-left">
              <div className="community-card">
                <div className="card-heading">
                  <div>
                    <h3>People You May Know</h3>
                    <p>Meet your neighbourhood members</p>
                  </div>

                  <button onClick={() => switchTab("Members")}>
                    View All →
                  </button>
                </div>

                <div className="member-grid">
                  {members.slice(0, 3).map((member) => (
                    <div
                      className="member-card"
                      key={member.id}
                      onMouseMove={tiltCard}
                      onMouseLeave={resetTilt}
                    >
                      <div className={`member-avatar ${member.color}`}>
                        {member.initials}
                        {member.online && <i className="online-dot"></i>}
                      </div>

                      <h4
                        className="member-name-button"
                        onClick={() => setSelectedMember(member)}
                      >
                        {member.name}
                      </h4>
                      <p>{member.role}</p>

                      <small>⌖ {member.location}</small>

                      <button
                        className="outline-button"
                        onClick={() => connectMember(member.name)}
                      >
                        + Connect
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* ACTIVITY FEED */}

              <div className="community-card">
                <div className="card-heading">
                  <div>
                    <h3>Community Activity</h3>
                    <p>See what's happening around you</p>
                  </div>

                  <span className="live-label">● LIVE FEED</span>
                </div>

                <button className="post-update-button" onClick={postUpdate}>
                  ✎ Share something helpful with the community...
                </button>

                {activities.map((activity) => (
                  <div className="activity-item" key={activity.id}>
                    <div className="activity-avatar">{activity.avatar}</div>

                    <div className="activity-content">
                      <div className="activity-meta">
                        <strong>{activity.name}</strong> {activity.action}
                        <small>{activity.time}</small>
                      </div>

                      <p>{activity.text}</p>

                      <button
                        className="like-button"
                        onClick={() => toggleLike(activity.id)}
                      >
                        {liked.includes(activity.id) ? "♥" : "♡"}{" "}
                        {activity.likes + (liked.includes(activity.id) ? 1 : 0)}{" "}
                        Appreciate
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* GROUP SIDEBAR */}

            <aside className="community-card group-sidebar">
              <h3>Explore Groups</h3>

              <p>Find people with similar interests</p>

              {groups.map((group) => (
                <div className="group-item" key={group.id}>
                  <div className="group-icon">{group.icon}</div>

                  <div className="group-details">
                    <strong>{group.name}</strong>
                    <small>{group.members} members</small>
                  </div>

                  <button onClick={() => toggleGroup(group.id)}>
                    {group.joined ? "✓" : "+"}
                  </button>
                </div>
              ))}

              <button
                className="view-groups"
                onClick={() => switchTab("Groups")}
              >
                Explore All Groups →
              </button>

              <div className="kindness-card">
                <span>✳</span>
                <small>LIFELOOP PROMISE</small>
                <h3>
                  Pass It On.
                  <br />
                  Lift Someone Up.
                </h3>
                <p>Every shared resource creates a little act of kindness.</p>
                <div className="achievement-row">
                  <span title="Sharing Champion">★</span>
                  <span title="Community Helper">✦</span>
                  <span title="Neighbour of the Year">♢</span>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* MEMBERS */}

        {activeTab === "Members" && (
          <div className="community-card">
            <div className="card-heading">
              <div>
                <h3>Community Members</h3>
                <p>Discover people in your community</p>
              </div>
            </div>

            <div className="member-filters">
              <input
                type="text"
                placeholder="Search members, location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="All">All Interests</option>
                <option value="Books">Books</option>
                <option value="Education">Education</option>
                <option value="Clothing">Clothing</option>
                <option value="Reuse">Reuse</option>
                <option value="Food">Food</option>
                <option value="Sports">Sports</option>
              </select>
            </div>

            <div className="category-chips">
              {["All", "Books", "Clothing", "Reuse", "Food", "Sports"].map((item) => (
                <button
                  key={item}
                  className={category === item ? "active" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="member-grid">
              {filteredMembers.map((member) => (
                <div
                  className="member-card"
                  key={member.id}
                  onMouseMove={tiltCard}
                  onMouseLeave={resetTilt}
                >
                  <div className={`member-avatar ${member.color}`}>
                    {member.initials}
                  </div>

                  <h4
                    className="member-name-button"
                    onClick={() => setSelectedMember(member)}
                  >
                    {member.name}
                  </h4>
                  <p>{member.role}</p>

                  <small>⌖ {member.location}</small>

                  <div className="interest-tags">
                    {member.interests.map((interest) => (
                      <span key={interest}>{interest}</span>
                    ))}
                  </div>

                  <button
                    className="outline-button"
                    onClick={() => connectMember(member.name)}
                  >
                    + Connect
                  </button>
                </div>
              ))}

              {filteredMembers.length === 0 && (
                <div className="empty-state">
                  <span>⌕</span>
                  <h4>No matching members found</h4>
                  <p>Try another name, location, or interest.</p>
                  <button onClick={() => { setSearch(""); setCategory("All"); }}>
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* GROUPS */}

        {activeTab === "Groups" && (
          <div className="community-card">
            <h3>Community Groups</h3>
            <p>Join a circle and share your interests.</p>

            <div className="groups-grid">
              {groups.map((group) => (
                <div
                  className="group-card"
                  key={group.id}
                  onMouseMove={tiltCard}
                  onMouseLeave={resetTilt}
                >
                  <div className="large-group-icon">{group.icon}</div>

                  <h3>{group.name}</h3>

                  <p>{group.description}</p>

                  <small>{group.members} Members</small>

                  <button
                    className="primary-button"
                    onClick={() => toggleGroup(group.id)}
                  >
                    {group.joined ? "✓ Joined" : "Join Group"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Map" && (
          <div className="community-card community-map-card">
            <div className="card-heading">
              <div>
                <h3>Neighbourhood Map</h3>
                <p>Explore active circles and support nearby</p>
              </div>
              <button onClick={copyInvite}>+ Invite neighbours</button>
            </div>
            <div className="community-map">
              <span className="map-road road-one" /><span className="map-road road-two" />
              {[
                ["Adyar", "34%", "24%", "mint"],
                ["Velachery", "68%", "20%", "peach"],
                ["Guindy", "53%", "62%", "lavender"],
                ["Mylapore", "25%", "72%", "sky"],
                ["Anna Nagar", "78%", "54%", "rose"],
              ].map(([name, left, top, color]) => (
                <button
                  key={name}
                  className={`map-marker ${color}`}
                  style={{ left, top }}
                  onClick={() => showNotice(`${name} community circle selected`)}
                >
                  <i />{name}
                </button>
              ))}
              <div className="map-location">⌖ Your neighbourhood circle</div>
            </div>
            <div className="neighbourhood-circles">
              {["Adyar", "Velachery", "Guindy", "Mylapore"].map((area) => (
                <button key={area} onClick={() => showNotice(`${area} circle opened`)}>
                  <span>◎</span><strong>{area}</strong><small>48 active members</small>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Events" && (
          <div className="community-card">
            <div className="card-heading">
              <div><h3>Community Calendar</h3><p>Meetups, workshops, and volunteer drives</p></div>
              <button onClick={() => showNotice("Event creation form opened")}>+ Create event</button>
            </div>
            <div className="event-grid">
              {events.map((event) => (
                <article className="event-card" key={event.id}>
                  <div className="event-date"><strong>{event.day}</strong><span>{event.month}</span></div>
                  <div className="event-details">
                    <small>{event.type}</small>
                    <h3>{event.title}</h3>
                    <p>⌖ {event.place}</p>
                  </div>
                  <button className={event.joined ? "joined" : ""} onClick={() => toggleEvent(event.id)}>
                    {event.joined ? "✓ Registered" : "Join"}
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Help" && (
          <div className="community-card">
            <div className="card-heading">
              <div><h3>Mutual Help Requests</h3><p>Offer support to neighbours near you</p></div>
              <button onClick={() => showNotice("A new help request can be shared")}>+ Ask for help</button>
            </div>
            <div className="help-list">
              {helpRequests.map((request) => (
                <article className="help-card" key={request.id}>
                  <div className={`urgency urgency-${request.urgency.toLowerCase()}`}>{request.urgency}</div>
                  <div className="help-details">
                    <h3>{request.title}</h3>
                    <p>Requested by {request.owner} · ⌖ {request.area}</p>
                  </div>
                  <div className="help-actions">
                    <small>{request.replies} responses</small>
                    <button onClick={() => respondToHelp(request.id)}>I can help</button>
                  </div>
                </article>
              ))}
            </div>
            <div className="impact-strip">
              <strong>2,480</strong><span>Acts of help this year</span>
              <strong>68%</strong><span>Requests fulfilled</span>
              <strong>4.9/5</strong><span>Helper rating</span>
            </div>
          </div>
        )}

        {activeTab === "Forum" && (
          <div className="community-card">
            <div className="card-heading">
              <div><h3>Community Discussions</h3><p>Questions, local news, groups, and announcements</p></div>
              <button onClick={() => showNotice("Discussion composer opened")}>+ Start discussion</button>
            </div>
            <div className="forum-list">
              {forumTopics.map((topic) => (
                <article className="forum-topic" key={topic.id}>
                  <span className="topic-icon">◫</span>
                  <div><small>{topic.category}</small><h3>{topic.title}</h3><p>Started by {topic.author}</p></div>
                  <button onClick={() => showNotice(`${topic.replies} community replies`)}>{topic.replies} replies</button>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Directory" && (
          <div className="community-card">
            <div className="card-heading">
              <div><h3>Community Resource Directory</h3><p>Trusted local helpers and shared facilities</p></div>
              <button onClick={() => showNotice("Directory listing submitted")}>+ Add resource</button>
            </div>
            <div className="directory-grid">
              {directoryData.map((resource) => (
                <article className="directory-card" key={resource.name}>
                  <div className="directory-icon">⌂</div>
                  <small>{resource.type}</small>
                  <h3>{resource.name}</h3>
                  <p>⌖ {resource.area}</p>
                  <span><i /> {resource.status} now</span>
                  <button onClick={() => showNotice(`Opening ${resource.name}`)}>View details</button>
                </article>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Polls" && (
          <div className="community-card poll-card">
            <span className="testimonial-label">COMMUNITY VOTE</span>
            <h3>What should our next neighbourhood project be?</h3>
            {["Community library", "Shared tool library", "Monthly food drive"].map((option, index) => {
              const total = pollVotes.results.reduce((sum, value) => sum + value, 0);
              const percentage = Math.round((pollVotes.results[index] / total) * 100);
              return (
                <button
                  key={option}
                  className={`poll-option ${pollVotes.option === index ? "selected" : ""}`}
                  onClick={() => voteInPoll(index)}
                >
                  <span className="poll-fill" style={{ width: `${percentage}%` }} />
                  <strong>{option}</strong><small>{percentage}%</small>
                </button>
              );
            })}
            <p className="poll-total">{pollVotes.results.reduce((sum, value) => sum + value, 0)} neighbours have voted</p>
          </div>
        )}

        {/* MESSAGES */}

        {activeTab === "Messages" && (
          <div className="community-card chat-section">
            <div className="chat-header">
              <div className="member-avatar mint">AM</div>

              <div>
                <h3>Aarav Menon</h3>
                <small>Community Member</small>
              </div>
            </div>

            <div className="chat-messages">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={msg.own ? "message own" : "message"}
                >
                  <p>{msg.text}</p>
                </div>
              ))}
              {typing && (
                <div className="typing-indicator" aria-label="Aarav is typing">
                  <i /><i /><i />
                  <span>Aarav is typing</span>
                </div>
              )}
            </div>

            <form className="chat-input" onSubmit={sendMessage}>
              <input
                type="text"
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <button type="submit">Send ↑</button>
            </form>

            <small className="demo-note">
              Demo messages are temporary and are not saved to a database.
            </small>
          </div>
        )}
          </>
        )}
      </section>

      <section className="testimonials-section">
        <div className="testimonial-card">
          <span className="testimonial-label">COMMUNITY STORIES</span>
          <blockquote>“{testimonialsData[testimonialIndex].quote}”</blockquote>
          <div className="testimonial-person">
            <div className="testimonial-avatar">
              {testimonialsData[testimonialIndex].name.split(" ").map((word) => word[0]).join("")}
            </div>
            <div>
              <strong>{testimonialsData[testimonialIndex].name}</strong>
              <small>{testimonialsData[testimonialIndex].role}</small>
            </div>
          </div>
          <div className="testimonial-controls">
            {testimonialsData.map((item, index) => (
              <button
                key={item.name}
                className={testimonialIndex === index ? "active" : ""}
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => setTestimonialIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="community-footer">
        <div className="community-logo">
          <span>↻</span>
          <div>
            LIFELOOP
            <small>RESOURCE EXCHANGE NETWORK</small>
          </div>
        </div>

        <p>Less Waste. More Connection. Stronger Communities.</p>

        <small>© 2026 LIFELOOP. All Rights Reserved.</small>
      </footer>

      {showTour && (
        <div className="onboarding-tour" role="dialog" aria-label="Community page tour">
          <button className="tour-close" onClick={() => setShowTour(false)}>×</button>
          <div className="tour-progress">{tourStep + 1} / 3</div>
          <h3>
            {["Welcome to your community", "Discover local members", "Share and connect"][tourStep]}
          </h3>
          <p>
            {[
              "Explore neighbours, groups, and shared resources in one place.",
              "Search people and filter them by interests that matter to you.",
              "Join groups, appreciate updates, and start friendly conversations.",
            ][tourStep]}
          </p>
          <div className="tour-actions">
            <button onClick={() => setShowTour(false)}>Skip</button>
            <button
              onClick={() => {
                if (tourStep < 2) setTourStep((step) => step + 1);
                else setShowTour(false);
              }}
            >
              {tourStep < 2 ? "Next" : "Explore"}
            </button>
          </div>
        </div>
      )}

      {showTop && (
        <button
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      )}

      {selectedMember && (
        <div className="profile-modal" role="dialog" aria-label={`${selectedMember.name} profile`}>
          <button className="profile-backdrop" aria-label="Close profile" onClick={() => setSelectedMember(null)} />
          <article className="profile-panel">
            <button className="profile-close" onClick={() => setSelectedMember(null)}>×</button>
            <div className={`profile-avatar ${selectedMember.color}`}>{selectedMember.initials}</div>
            <div className="profile-status"><i /> Verified neighbour · {selectedMember.online ? "Online" : "Recently active"}</div>
            <h2>{selectedMember.name}</h2>
            <p>{selectedMember.role} · ⌖ {selectedMember.location}</p>
            <div className="profile-tags">{selectedMember.interests.map((interest) => <span key={interest}>{interest}</span>)}</div>
            <div className="profile-stats">
              <div><strong>24</strong><small>Shared items</small></div>
              <div><strong>18</strong><small>Helpful acts</small></div>
              <div><strong>4.9</strong><small>Trust rating</small></div>
            </div>
            <div className="profile-badges">
              <span title="Verified">✓</span><span title="Sharing Champion">★</span><span title="Top Helper">✦</span>
            </div>
            <blockquote>"A friendly neighbour who believes in sharing and helping others."</blockquote>
            <div className="profile-actions">
              <button onClick={() => toggleFollow(selectedMember.name)}>
                {following.includes(selectedMember.name) ? "✓ Following" : "+ Follow"}
              </button>
              <button onClick={() => { switchTab("Messages"); setSelectedMember(null); }}>Message</button>
              <button onClick={() => showNotice("Report/review tools opened")}>⋯</button>
            </div>
          </article>
        </div>
      )}

      <nav className="mobile-community-nav" aria-label="Community navigation">
        {["Discover", "Members", "Groups", "Map", "Events", "Help", "Forum", "Directory", "Polls", "Messages"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => switchTab(tab)}
          >
            <span>{["⌂", "♙", "◎", "⌖", "▣", "♡", "◫", "⌂", "◉", "◫"][["Discover", "Members", "Groups", "Map", "Events", "Help", "Forum", "Directory", "Polls", "Messages"].indexOf(tab)]}</span>
            {tab}
            {tab === "Messages" && unread > 0 && <i>{unread}</i>}
          </button>
        ))}
      </nav>

      {/* NOTIFICATION */}

      {notification && <div className="community-toast">✓ {notification}</div>}
    </div>
  );
}

export default Community;
