import { FormEvent, useState } from "react";

const capabilities = [
  {
    title: "飞行服务平台",
    description: "统一接入空域申请、航线审批、计划报备与飞行日志，面向政企客户提供标准化低空运行流程。",
  },
  {
    title: "机队运营中心",
    description: "覆盖机型、载荷、电池、飞手、维护记录和任务工单，支撑多区域机队统筹运营。",
  },
  {
    title: "城市应用引擎",
    description: "适配巡检、物流、安防、应急、环保、水务等城市治理与产业应用场景。",
  },
];

const scenarios = [
  {
    name: "城市巡检",
    detail: "桥梁、河道、园区、港区和重点工程自动化巡检，异常自动回传并联动告警。",
  },
  {
    name: "低空物流",
    detail: "支持医疗物资、园区配送和应急补给，统一管理航线走廊、时窗和起降点。",
  },
  {
    name: "应急响应",
    detail: "事件发生后快速调度最近机组，联动图传、喊话、照明与热成像能力。",
  },
  {
    name: "监管协同",
    detail: "面向主管单位提供飞行看板、运行统计、合规审计和跨区域协同接口。",
  },
];

const metrics = [
  { value: "300+", label: "接入无人机" },
  { value: "40+", label: "示范场景" },
  { value: "99.2%", label: "合规飞行率" },
  { value: "24/7", label: "平台运行保障" },
];

const notices = [
  "支持市级平台、区级节点和园区级业务系统分层部署",
  "预留地图、视频、IoT、AI 识别与政务接口扩展能力",
  "可按企业品牌、监管需求和业务场景进行二次定制",
];

const dashboardStats = [
  { label: "在线无人机", value: "128", note: "较昨日 +12" },
  { label: "今日任务", value: "342", note: "执行率 97.8%" },
  { label: "实时告警", value: "07", note: "3 条待复核" },
  { label: "运行区县", value: "16", note: "全部在线" },
];

const dashboardTasks = [
  { id: "TJ-JH-2048", name: "滨海港区巡检", status: "执行中", area: "滨海新区" },
  { id: "TJ-WL-1182", name: "医疗物资投送", status: "返航中", area: "武清区" },
  { id: "TJ-YJ-0316", name: "河道应急排查", status: "待指派", area: "津南区" },
];

const demoCredentials = {
  username: "admin",
  password: "123456",
};

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("operator");
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (username === demoCredentials.username && password === demoCredentials.password) {
      setError("");
      setIsLoggedIn(true);
      return;
    }

    setError("账号或密码不正确，请使用演示账号 admin / 123456。");
  }

  if (isLoggedIn) {
    return (
      <main className="dashboard-shell">
        <header className="dashboard-topbar">
          <div>
            <p className="section-eyebrow">Console</p>
            <h1>无人机管理平台总览</h1>
          </div>

          <div className="dashboard-user">
            <span>{role === "operator" ? "平台运营中心" : "演示账号"}</span>
            <button
              type="button"
              className="logout-button"
              onClick={() => {
                setIsLoggedIn(false);
                setPassword("");
              }}
            >
              退出登录
            </button>
          </div>
        </header>

        <section className="dashboard-stat-grid">
          {dashboardStats.map((item) => (
            <article key={item.label} className="dashboard-card">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.note}</p>
            </article>
          ))}
        </section>

        <section className="dashboard-main-grid">
          <article className="dashboard-panel">
            <div className="dashboard-panel-head">
              <div>
                <p className="section-eyebrow">Airspace</p>
                <h2>低空运行态势</h2>
              </div>
              <span className="dashboard-tag">实时更新</span>
            </div>

            <div className="dashboard-map">
              <div className="visual-grid" />
              <div className="visual-ring visual-ring-a" />
              <div className="visual-ring visual-ring-b" />
              <div className="visual-node visual-node-a">滨海</div>
              <div className="visual-node visual-node-b">武清</div>
              <div className="visual-node visual-node-c">津南</div>
              <div className="visual-pulse">63 条航线正常运行</div>
            </div>
          </article>

          <article className="dashboard-panel">
            <div className="dashboard-panel-head">
              <div>
                <p className="section-eyebrow">Tasks</p>
                <h2>任务队列</h2>
              </div>
            </div>

            <div className="task-list">
              {dashboardTasks.map((task) => (
                <article key={task.id} className="task-item">
                  <div>
                    <strong>{task.name}</strong>
                    <p>
                      {task.id} · {task.area}
                    </p>
                  </div>
                  <span className="task-status">{task.status}</span>
                </article>
              ))}
            </div>
          </article>
        </section>
      </main>
    );
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">A</span>
          <div>
            <strong>AirLink</strong>
            <span>无人机管理平台</span>
          </div>
        </a>

        <nav className="nav">
          <a href="#platform">平台能力</a>
          <a href="#scenarios">应用场景</a>
          <a href="#contact">方案咨询</a>
        </nav>

        <a className="login-link" href="#login">
          平台登录
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">低空经济数字底座</p>
          <h1>面向政企场景的无人机管理平台</h1>
          <p className="hero-text">
            聚合飞行服务、机队运营、任务协同和运行监管能力，为城市低空经济建设提供统一入口、统一调度和统一展示平台。
          </p>

          <div className="hero-actions">
            <a className="primary-button" href="#login">
              进入平台
            </a>
            <a className="secondary-button" href="#platform">
              查看解决方案
            </a>
          </div>

          <div className="metric-row">
            {metrics.map((item) => (
              <article key={item.label} className="metric-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>

        <aside className="hero-visual">
          <div className="visual-panel">
            <div className="visual-grid" />
            <div className="visual-ring visual-ring-a" />
            <div className="visual-ring visual-ring-b" />
            <div className="visual-node visual-node-a">空域服务</div>
            <div className="visual-node visual-node-b">机队运营</div>
            <div className="visual-node visual-node-c">监管协同</div>
            <div className="visual-pulse">实时运行中</div>
          </div>
        </aside>
      </section>

      <section className="platform-section" id="platform">
        <div className="section-heading">
          <p className="section-eyebrow">Platform</p>
          <h2>一套平台，覆盖低空运行全链路</h2>
        </div>

        <div className="capability-grid">
          {capabilities.map((item) => (
            <article key={item.title} className="capability-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section" id="scenarios">
        <div className="scenario-panel">
          <div className="section-heading left-align">
            <p className="section-eyebrow">Scenarios</p>
            <h2>典型应用场景</h2>
          </div>

          <div className="scenario-list">
            {scenarios.map((item) => (
              <article key={item.name} className="scenario-item">
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="login-panel" id="login">
          <p className="section-eyebrow">Access</p>
          <h2>平台登录入口</h2>
          <p className="login-text">
            面向运营人员、飞手、监管单位和合作企业提供分角色登录入口。当前为演示版，可使用测试账号进入后台总览。
          </p>

          <form className="login-form" onSubmit={handleLogin}>
            <label>
              <span>账号</span>
              <input
                type="text"
                placeholder="请输入账号"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </label>
            <label>
              <span>密码</span>
              <input
                type="password"
                placeholder="请输入密码"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <label>
              <span>登录身份</span>
              <select value={role} onChange={(event) => setRole(event.target.value)}>
                <option value="operator">平台运营中心</option>
                <option value="pilot">飞手 / 机组</option>
                <option value="supervisor">监管单位</option>
                <option value="enterprise">合作企业</option>
              </select>
            </label>

            <button type="submit" className="login-button">
              登录演示平台
            </button>
          </form>

          {error ? <p className="login-error">{error}</p> : null}

          <div className="login-note">
            <span>演示账号</span>
            <p>
              账号：<strong>admin</strong>，密码：<strong>123456</strong>
            </p>
          </div>
        </aside>
      </section>

      <section className="notice-section" id="contact">
        <div className="section-heading left-align">
          <p className="section-eyebrow">Delivery</p>
          <h2>项目交付方向</h2>
        </div>

        <div className="notice-grid">
          {notices.map((item) => (
            <article key={item} className="notice-card">
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
