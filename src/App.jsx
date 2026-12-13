
import { useMemo, useState } from "react";
import { Routes, Route, NavLink, Link } from "react-router-dom";
import {
  Leaf, Menu, X, Search, Plus, HeartHandshake, ArrowRight,
  MapPin, UserRound, Package, ClipboardList, Users,
  LogOut, CheckCircle2, Clock3, ShieldCheck, BookOpen,
  Recycle, HandHeart
} from "lucide-react";

import { seedResources, categories } from "./data";

function App() {
  const [resources, updateResources] = useState(seedResources);
  const [requests, updateRequests] = useState([]);
  const [menuVisible, setMenuVisible] = useState(false);
  const [currentUser, updateUser] = useState({
    name: "Community Member",
    email: "member@example.com"
  });

  const handleAddResource = (newItem) => {
    const resource = {
      ...newItem,
      id: Date.now(),
      owner: currentUser.name
    };

    updateResources(oldResources => [resource, ...oldResources]);
  };

  const handleRequest = (itemName) => {
    updateRequests(oldRequests => [
      {
        id: Date.now(),
        item: itemName,
        status: "Pending"
      },
      ...oldRequests
    ]);
  };

  const navigation = [
    { path: "/", label: "Home" },
    { path: "/explore", label: "Explore" },
    { path: "/add-resource", label: "Add resource" },
    { path: "/donations", label: "Donations" },
    { path: "/requests", label: "Requests" },
    { path: "/community", label: "Community" },
    { path: "/profile", label: "Profile" },
    { path: "/admin", label: "Admin" }
  ];

  return (
    <div className="app-shell">
      <header className="topbar">

        <Link
          to="/"
          className="brand"
          onClick={() => setMenuVisible(false)}
        >
          <span className="brand-mark">
            <Leaf size={21} />
          </span>

          <span>
            LIFE<span>LOOP</span>
            <small>SHARE MORE. WASTE LESS.</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuVisible(!menuVisible)}
          aria-label="Toggle menu"
        >
          {menuVisible ? <X /> : <Menu />}
        </button>

        <nav className={menuVisible ? "nav-links open" : "nav-links"}>
          {navigation.map((nav) => (
            <NavLink
              key={nav.path}
              to={nav.path}
              end={nav.path === "/"}
              onClick={() => setMenuVisible(false)}
            >
              {nav.label}
            </NavLink>
          ))}
        </nav>

        <Link className="nav-cta" to="/add-resource">
          <Plus size={16} />
          Share an item
        </Link>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home resources={resources} />} />

          <Route
            path="/explore"
            element={
              <Explore
                resources={resources}
                onRequest={handleRequest}
              />
            }
          />

          <Route
            path="/add-resource"
            element={<AddResource onAdd={handleAddResource} />}
          />

          <Route
            path="/donations"
            element={
              <Donations
                resources={resources.filter(item => item.type === "Donate")}
                onRequest={handleRequest}
              />
            }
          />

          <Route
            path="/requests"
            element={<Requests requests={requests} />}
          />

          <Route path="/community" element={<Community />} />

          <Route
            path="/profile"
            element={
              <Profile
                user={currentUser}
                setUser={updateUser}
                resources={resources}
              />
            }
          />

          <Route
            path="/admin"
            element={
              <Admin
                resources={resources}
                requests={requests}
              />
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <Leaf size={18} /> LIFELOOP
        </div>
        <span>Small exchanges. Stronger communities.</span>
        <span>© {new Date().getFullYear()} LIFELOOP</span>
      </footer>
    </div>
  );
}

function PageIntro({ eyebrow, title, desc, children }) {
  return (
    <div className="page-intro">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="muted intro-desc">{desc}</p>
      </div>
      {children}
    </div>
  );
}

function Home({ resources }) {
  const steps = [
    {
      number: "01",
      icon: <Search />,
      title: "Discover",
      description: "Browse useful items shared by people around your community."
    },
    {
      number: "02",
      icon: <HandHeart />,
      title: "Connect",
      description: "Send a request and agree on a convenient, safe handover."
    },
    {
      number: "03",
      icon: <Recycle />,
      title: "Pass it on",
      description: "Give an item a second life and keep useful things in circulation."
    }
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="pill">
            <span className="dot" />
            COMMUNITY RESOURCE EXCHANGE
          </div>

          <h1>
            Good things deserve<br />
            <em>another life.</em>
          </h1>

          <p>
            Share what you no longer need. Find what helps you move forward.
            Build a more connected, less wasteful community.
          </p>

          <div className="hero-actions">
            <Link className="button primary" to="/explore">
              Explore resources <ArrowRight size={17} />
            </Link>

            <Link className="button secondary" to="/add-resource">
              Share something <Plus size={17} />
            </Link>
          </div>

          <div className="hero-note">
            <Users size={16} />
            Made for neighbours, by neighbours
          </div>
        </div>

        <div className="hero-art">
          <div className="art-circle">
            <div className="art-leaf">🌱</div>
            <div className="floating-card card-one">
              📚 <span>Books shared</span>
            </div>
            <div className="floating-card card-two">
              🪴 <span>New beginnings</span>
            </div>
            <div className="floating-card card-three">
              🤝 <span>People connected</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <Stat value={resources.length.toString()} label="Resources listed" />
        <Stat value="8" label="Community modules" />
        <Stat value="1" label="Shared purpose" />
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>A simple loop of giving</h2>
          </div>

          <Link to="/explore" className="text-link">
            See all resources <ArrowRight size={16} />
          </Link>
        </div>

        <div className="steps-grid">
          {steps.map(step => (
            <Step
              key={step.number}
              n={step.number}
              icon={step.icon}
              title={step.title}
              text={step.description}
            />
          ))}
        </div>
      </section>

      <section className="section featured">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FRESHLY SHARED</p>
            <h2>Find something useful</h2>
          </div>

          <Link to="/explore" className="text-link">
            Browse all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="resource-grid">
          {resources.slice(0, 3).map(item => (
            <ResourceCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }) {
  return (
    <div className="stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function Step({ n, icon, title, text }) {
  return (
    <article className="step-card">
      <span className="step-number">{n}</span>
      <div className="step-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function ResourceCard({ item, onRequest }) {
  return (
    <article className="resource-card">
      <div className="resource-visual">
        <span className="resource-emoji">{item.emoji || "📦"}</span>
        <span className="tag">{item.type}</span>
      </div>

      <div className="resource-content">
        <div className="card-meta">
          {item.category} · {item.condition}
        </div>

        <h3>{item.title}</h3>
        <p>{item.description}</p>

        <div className="resource-bottom">
          <span>
            <MapPin size={14} />
            {item.location}
          </span>

          {onRequest && (
            <button
              className="small-button"
              onClick={() => onRequest(item.title)}
            >
              Request
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function Explore({ resources, onRequest }) {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const matchingResources = useMemo(() => {
    return resources.filter(item => {
      const categoryMatch =
        selectedCategory === "All" ||
        item.category === selectedCategory;

      const searchMatch = [
        item.title,
        item.description,
        item.location
      ].join(" ").toLowerCase().includes(searchText.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [resources, selectedCategory, searchText]);

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="THE COMMUNITY SHELF"
        title="Explore resources"
        desc="Browse items shared by people nearby. There might be just what you need."
      />

      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            placeholder="Search items or locations..."
          />
        </div>

        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
        >
          {categories.map(category => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="result-line">
        {matchingResources.length} resources found
      </div>

      <div className="resource-grid">
        {matchingResources.map(item => (
          <ResourceCard
            key={item.id}
            item={item}
            onRequest={onRequest}
          />
        ))}
      </div>

      {matchingResources.length === 0 && (
        <Empty
          title="No matching resources"
          text="Try another search or category."
        />
      )}
    </div>
  );
}

function AddResource({ onAdd }) {
  const initialForm = {
    title: "",
    category: "Books",
    condition: "Good",
    location: "",
    type: "Share",
    description: "",
    emoji: "📦"
  };

  const [formData, setFormData] = useState(initialForm);
  const [isSaved, setIsSaved] = useState(false);

  const updateField = e => {
    const { name, value } = e.target;
    setFormData(previous => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    onAdd(formData);
    setIsSaved(true);
    setFormData({ ...initialForm });
  };

  return (
    <div className="page-wrap narrow">
      <PageIntro
        eyebrow="PASS IT FORWARD"
        title="Share a resource"
        desc="List an item that could be useful to someone else. Please only list items you are allowed to share."
      />

      <form className="form-card" onSubmit={handleSubmit}>
        {isSaved && (
          <div className="success">
            <CheckCircle2 size={17} />
            Resource added to the community list.
          </div>
        )}

        <Field label="Item name">
          <input
            name="title"
            value={formData.title}
            onChange={updateField}
            required
            placeholder="e.g. A set of story books"
          />
        </Field>

        <div className="form-row">
          <Field label="Category">
            <select
              name="category"
              value={formData.category}
              onChange={updateField}
            >
              {categories.slice(1).map(category => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </Field>

          <Field label="Condition">
            <select
              name="condition"
              value={formData.condition}
              onChange={updateField}
            >
              <option>New</option>
              <option>Very good</option>
              <option>Good</option>
              <option>Usable</option>
            </select>
          </Field>
        </div>

        <div className="form-row">
          <Field label="Sharing type">
            <select
              name="type"
              value={formData.type}
              onChange={updateField}
            >
              <option>Share</option>
              <option>Donate</option>
              <option>Exchange</option>
            </select>
          </Field>

          <Field label="Your area">
            <input
              name="location"
              value={formData.location}
              onChange={updateField}
              required
              placeholder="e.g. Peelamedu"
            />
          </Field>
        </div>

        <Field label="Description">
          <textarea
            name="description"
            value={formData.description}
            onChange={updateField}
            required
            rows="4"
            placeholder="Describe the item and how it can be collected..."
          />
        </Field>

        <button className="button primary full" type="submit">
          Publish resource <ArrowRight size={17} />
        </button>

        <p className="form-hint">
          Demo mode: this listing is stored in the current browser session only.
        </p>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function Donations({ resources, onRequest }) {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="GIVE WITH PURPOSE"
        title="Donations"
        desc="Discover items that community members have offered to donate."
      />

      <div className="callout">
        <HeartHandshake size={24} />
        <div>
          <strong>Every useful item can make a difference.</strong>
          <p>
            Coordinate respectfully with the person offering the donation.
          </p>
        </div>
      </div>

      <div className="resource-grid">
        {resources.map(item => (
          <ResourceCard
            key={item.id}
            item={item}
            onRequest={onRequest}
          />
        ))}
      </div>

      {resources.length === 0 && (
        <Empty
          title="No donations listed yet"
          text="Check back soon, or add a donation of your own."
        />
      )}
    </div>
  );
}

function Requests({ requests }) {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="YOUR ACTIVITY"
        title="Exchange requests"
        desc="Track requests you have made during this browsing session."
      />

      <div className="request-list">
        {requests.map(request => (
          <div className="request-row" key={request.id}>
            <div className="request-icon">
              <Package />
            </div>

            <div className="request-info">
              <strong>{request.item}</strong>
              <span>Request submitted</span>
            </div>

            <span className="status">
              <Clock3 size={14} />
              {request.status}
            </span>
          </div>
        ))}
      </div>

      {requests.length === 0 && (
        <Empty
          title="No requests yet"
          text="Explore resources and request an item to see it here."
        />
      )}
    </div>
  );
}

function Community() {
  const members = [
    ["AN", "Ananya", "Books & learning"],
    ["KR", "Karthik", "Gardening & tools"],
    ["MD", "Meera", "Home essentials"],
    ["AR", "Arun", "Sports & outdoors"]
  ];

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="PEOPLE MAKE THE LOOP"
        title="Community"
        desc="A thoughtful community starts with small acts of sharing."
      />

      <div className="community-banner">
        <div>
          <p className="eyebrow">OUR SHARED VALUES</p>
          <h2>Trust grows when<br />we help each other.</h2>
          <p>
            Be kind, describe items honestly, agree on handovers clearly
            and respect everyone's time.
          </p>
        </div>

        <div className="community-illustration">🤝🌿</div>
      </div>

      <h2 className="subheading">Community members</h2>

      <div className="people-grid">
        {members.map(person => (
          <article className="person-card" key={person[1]}>
            <div className="avatar">{person[0]}</div>
            <strong>{person[1]}</strong>
            <span>{person[2]}</span>
          </article>
        ))}
      </div>
    </div>
  );
}

function Profile({ user, setUser, resources }) {
  const [displayName, setDisplayName] = useState(user.name);
  const [emailAddress, setEmailAddress] = useState(user.email);
  const [updated, setUpdated] = useState(false);

  const saveProfile = e => {
    e.preventDefault();
    setUser({
      name: displayName,
      email: emailAddress
    });
    setUpdated(true);
  };

  return (
    <div className="page-wrap narrow">
      <PageIntro
        eyebrow="YOUR SPACE"
        title="User profile"
        desc="Manage your demo profile and view your contributions."
      />

      <div className="profile-summary">
        <div className="profile-avatar">
          <UserRound />
        </div>

        <div>
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </div>
      </div>

      <form className="form-card" onSubmit={saveProfile}>
        {updated && (
          <div className="success">
            <CheckCircle2 size={17} />
            Profile updated for this session.
          </div>
        )}

        <Field label="Display name">
          <input
            value={displayName}
            onChange={e => setDisplayName(e.target.value)}
            required
          />
        </Field>

        <Field label="Email">
          <input
            type="email"
            value={emailAddress}
            onChange={e => setEmailAddress(e.target.value)}
            required
          />
        </Field>

        <button className="button primary full">
          Save profile
        </button>

        <p className="form-hint">
          Demo profile only. Authentication and permanent storage
          will be added with the backend.
        </p>
      </form>

      <div className="profile-stat">
        <Package />
        <div>
          <strong>{resources.length}</strong>
          <span>Resources currently listed in this demo</span>
        </div>
      </div>
    </div>
  );
}

function Admin({ resources, requests }) {
  const statistics = [
    { icon: <Users />, label: "Demo users", value: "4" },
    { icon: <Package />, label: "Resources", value: resources.length },
    { icon: <ClipboardList />, label: "Requests", value: requests.length },
    { icon: <ShieldCheck />, label: "Pending review", value: "0" }
  ];

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="SITE OVERVIEW"
        title="Admin dashboard"
        desc="A simple overview of the current demo data. Admin permissions and moderation APIs are not connected yet."
      />

      <div className="admin-grid">
        {statistics.map((stat, index) => (
          <AdminStat
            key={index}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
          />
        ))}
      </div>

      <div className="admin-panel">
        <h3>Recent resources</h3>

        {resources.slice(0, 5).map(resource => (
          <div className="admin-row" key={resource.id}>
            <span>{resource.emoji} {resource.title}</span>
            <span className="muted">{resource.category}</span>
            <span className="status approved">Listed</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminStat({ icon, label, value }) {
  return (
    <div className="admin-stat">
      <div>{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Empty({ title, text }) {
  return (
    <div className="empty">
      <div>🌱</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function NotFound() {
  return (
    <div className="page-wrap">
      <Empty
        title="Page not found"
        text="The page you're looking for doesn't exist."
      />

      <Link to="/" className="button primary">
        Back home
      </Link>
    </div>
  );
}

export default App;
