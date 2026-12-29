// @ts-nocheck
import { useState } from "react";
import "./main.css";
import { myProjects } from "./myProjects";
import { AnimatePresence, motion } from "framer-motion";

const Main = () => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <main id="projects" className="projects-section">
      {/* heading */}
      <div className="section-heading">
        <h2 className="section-title">My Projects</h2>
      </div>

      {/* All projects */}
      <section
        className="right-section projects-grid"
        aria-label="My Projects"
        itemScope
        itemType="https://schema.org/ItemList"
      >
        <meta itemProp="name" content="My Projects — Fawzy Basuony" />
        <AnimatePresence>
          {myProjects.map((item, index) => {
            const isExpanded = item.id === expandedId;

            return (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                key={item.id}
                className="card"
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/CreativeWork"
              >
                <meta itemProp="position" content={String(index + 1)} />
                <div className="card-media">
                  <img
                    className={
                      item.imgPath === "/sehvya.png"
                        ? "card-img card-img-center"
                        : "card-img"
                    }
                    src={item.imgPath}
                    alt={`${item.projectTitle} — ${item.projectTag}`}
                    loading="lazy"
                    itemProp="image"
                  />
                </div>

                <div className="box">
                  <h2 className="title" itemProp="name">
                    {item.projectTitle}
                  </h2>
                  <p className="sub-title" itemProp="keywords">
                    {item.projectTag}
                  </p>
                  <meta itemProp="description" content={item.description} />

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                        className="description"
                      >
                        {item.description}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="flex icons">
                    <div className="card-links">
                      {item.projectLink && (
                        <a
                          href={item.projectLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Live demo of ${item.projectTitle}`}
                          itemProp="url"
                        >
                          <span className="icon-link" aria-hidden="true"></span>
                        </a>
                      )}
                      {item.githubLink && (
                        <a
                          href={item.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub repository for ${item.projectTitle}`}
                        >
                          <span className="icon-github" aria-hidden="true"></span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      className="link flex more-btn"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? "less" : "more"}
                      <span
                        className={`icon-arrow-right more-arrow ${
                          isExpanded ? "expanded" : ""
                        }`}
                        aria-hidden="true"
                      ></span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </section>
    </main>
  );
};

export default Main;
