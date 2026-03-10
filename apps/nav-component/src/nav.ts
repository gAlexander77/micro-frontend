class AppNav extends HTMLElement {
  static get observedAttributes() {
    return ["links", "app-name"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  private render() {
    const appName = this.getAttribute("app-name") || "";
    const linksAttr = this.getAttribute("links") || "[]";
    let links: { label: string; href: string }[] = [];
    try {
      links = JSON.parse(linksAttr);
    } catch {
      links = [];
    }

    this.shadowRoot!.innerHTML = `
      <style>
        :host {
          display: block;
        }
        nav {
          display: flex;
          gap: 1rem;
          padding: 1rem 2rem;
          background-color: #111;
          color: #fff;
          align-items: center;
          flex-wrap: wrap;
          font-family: system-ui, sans-serif;
          margin: 0;
        }
        .title {
          font-weight: bold;
          margin-right: 1rem;
        }
        a {
          color: #ccc;
          text-decoration: none;
        }
        a:hover {
          color: #fff;
        }
      </style>
      <nav>
        <span class="title">${appName}</span>
        ${links.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
      </nav>
    `;
  }
}

customElements.define("app-nav", AppNav);
