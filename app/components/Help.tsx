import { Hero } from "./Fruit";
import { Icon } from "./Icon";
import { Row } from "./Row";

export function Help({
  onClose,
  label,
}: {
  onClose: () => void;
  label: string;
}) {
  return (
    <section className="page">
      <div className="content">
        <Hero />
        <h1>Fruit Match</h1>
        <p className="lead">Find the secret order of five fruits.</p>
        <div className="guide">
          <h2>How to play</h2>
          <p>Tap each fruit once. Your fifth tap checks the whole row.</p>
          <Row
            fruits={["apple", "grapes", "orange", "pear", "banana"]}
            score={2}
          />
          <p>
            A score of <strong>2</strong> means two fruits are in the right
            spots. You figure out which two. Match all five to win.
          </p>
        </div>
        <button className="btn primary pixel" onClick={onClose}>
          <Icon name="play" />
          {label}
        </button>
        <div className="credits">
          <span>
            By{" "}
            <a
              href="https://zachpatrick.com/work/fruit-match-game"
              target="_blank"
              rel="noreferrer"
            >
              Zach Patrick
            </a>
          </span>
          <span aria-hidden="true">·</span>
          <a
            href="https://www.instagram.com/theklemfamily/reel/C3eBuogNdlc/"
            target="_blank"
            rel="noreferrer"
          >
            Inspiration <Icon name="link" />
          </a>
        </div>
      </div>
    </section>
  );
}
