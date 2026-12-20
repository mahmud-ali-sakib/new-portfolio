import { useRef, useEffect } from "react";
import PropTypes from "prop-types";

const navItems = [
  {
    label: "Home",
    link: "#home",
    className: "nav-link active",
  },
  {
    label: "About",
    link: "#about",
    className: "nav-link",
  },
  {
    label: "Certificates",
    link: "#certificates",
    className: "nav-link",
  },
  {
    label: "Work",
    link: "#work",
    className: "nav-link",
  },
  {
    label: "Contact",
    link: "#contact",
    className: "nav-link md:hidden",
  },
];

const Navbar = ({ navOpen, onNavigate }) => {
  const lastActiveLink = useRef();
  const activeBox = useRef();

  const initActiveBox = () => {
    if (!activeBox.current || !lastActiveLink.current) return;
    activeBox.current.style.top = lastActiveLink.current.offsetTop + "px";
    activeBox.current.style.left = lastActiveLink.current.offsetLeft + "px";
    activeBox.current.style.width = lastActiveLink.current.offsetWidth + "px";
    activeBox.current.style.height = lastActiveLink.current.offsetHeight + "px";
  };

  useEffect(() => {
    initActiveBox();
    window.addEventListener("resize", initActiveBox);

    const sections = navItems
      .map(({ link }) => document.querySelector(link))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const link = Array.from(document.querySelectorAll(".nav-link")).find(
          (item) => item.getAttribute("href") === `#${visible.target.id}`,
        );
        if (link) activeCurrentLink({ currentTarget: link });
      },
      { rootMargin: "-20% 0px -65%", threshold: [0.1, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("resize", initActiveBox);
      observer.disconnect();
    };
  }, []);

  const activeCurrentLink = (event) => {
    lastActiveLink.current?.classList.remove('active');
    event.currentTarget.classList.add('active');
    lastActiveLink.current = event.currentTarget;

    activeBox.current.style.top = event.currentTarget.offsetTop + "px";
    activeBox.current.style.left = event.currentTarget.offsetLeft + "px";
    activeBox.current.style.width = event.currentTarget.offsetWidth + "px";
    activeBox.current.style.height = event.currentTarget.offsetHeight + "px";
  }

  return (
    <nav id="primary-navigation" className={"navbar" + (navOpen ? " active" : "")}>
      {navItems.map(({ label, link, className }, key) => (
        <a
          href={link}
          className={className}
          key={key}
          ref={link === "#home" ? lastActiveLink : undefined}
          onClick={(event) => {
            activeCurrentLink(event);
            onNavigate();
          }}
        >
          {label}
        </a>
      ))}
      <div className="active-box" ref={activeBox}></div>
    </nav>
  );
};

Navbar.propTypes = {
  navOpen: PropTypes.bool.isRequired,
  onNavigate: PropTypes.func,
};

export default Navbar;
