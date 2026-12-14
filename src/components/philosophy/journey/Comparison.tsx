"use client";
import { useWords, useSheet, Notes } from "../research/Shared";
import { sources, type Source } from "@/features/philosophy/journey/stages";
import { SourceTypeBadge } from "../common";
import { Memory } from "./Memory";

export function References({ ids }: { ids: Source[] }) {
  return (
    <ul className="jm-sources">
      {ids.map((id) => {
        const [type, title, url] = sources[id];
        return (
          <li key={id}>
            <SourceTypeBadge type={type} />
            <a href={url} rel="noreferrer" target="_blank">
              {title} ↗
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Collision() {
  const w = useWords(),
    s = useSheet("journey:context:collision");
  return (
    <section className="jm-study">
      <h3 className="serif">{w("Two orders of encounter", "两种相反的顺序")}</h3>
      <div className="jm-pair">
        <div>
          <small>{w("Intellectual history", "思想史上的先后")}</small>
          <strong className="serif">{w("Schopenhauer → Nietzsche", "叔本华 → 尼采")}</strong>
          {w(
            "Nietzsche read Schopenhauer early on and later challenged his assessment of striving and ascetic ideals.",
            "尼采早年阅读叔本华，后来批评了他对追求和禁欲理想的评价。",
          )}
        </div>
        <div>
          <small>{w("My reading order", "我的阅读顺序")}</small>
          <strong className="serif">{w("Nietzsche → Schopenhauer", "尼采 → 叔本华")}</strong>
          {w(
            "The Will to Power came before The World as Will and Representation.",
            "先读《权力意志》，后读《作为意志和表象的世界》。",
          )}
        </div>
      </div>
      <p>
        <b>{w("Retrospective hypothesis", "回顾性假设")}</b> ·{" "}
        {w(
          "Reading a possible response first might make the earlier problem feel like an objection to it. The two accounts may also address different questions. One asks what makes an effort worth affirming, the other asks why wanting persists after success.",
          "先接触一种可能的回应，再读到它试图处理的问题，后者也许会像是对前者的反驳。另一种解释是，双方在问不同的问题。一方问什么努力值得肯定，另一方问为什么成功之后欲求仍不断出现。",
        )}
      </p>
      <h4>{w("Will and representation", "意志与表象")}</h4>
      <dl className="jm-terms">
        <div>
          <dt>{w("Nietzsche", "尼采")}</dt>
          <dd>
            {w(
              "On one reading, will to power finds expression in self-overcoming. Resistance can give creation a direction. Does affirming life require affirming every struggle?",
              "在一种解读中，权力意志体现为自我超越。阻力可能为创造提供方向。肯定生命要求肯定每一次挣扎吗？",
            )}
          </dd>
        </div>
        <div>
          <dt>{w("Schopenhauer", "叔本华")}</dt>
          <dd>
            {w(
              "Metaphysical will names an underlying striving. Representation concerns how a world appears to a subject. Can stepping out of willing offer a peace that achievement cannot secure?",
              "形而上学的意志指向内在的不断追求。表象关乎世界如何向主体呈现。摆脱意欲是否能带来成就无法保证的平静？",
            )}
          </dd>
        </div>
        <div>
          <dt>{w("My Philosophy", "我的思想")}</dt>
          <dd>
            {w(
              "Examine a desire rationally. Is my motivation autonomous? Does the task itself interest me? Adaptive representation means revising my account of the obstacle as evidence changes.",
              "理性地审视欲望。动机是否自主？任务本身是否吸引我？适应性表征意味着随证据变化而调整对障碍的理解。",
            )}
          </dd>
        </div>
      </dl>
      <p>
        {w(
          "The analogy stops at how a situation appears. A mental representation in cognitive science can be an information-bearing structure. Schopenhauer’s account concerns the relation between subject and object. Neither historical sense of will measures personal motivation.",
          "类比只延伸到情境如何呈现。认知科学中的心理表征可以指承载信息的结构。叔本华的表象讨论主客体关系。两种历史上的意志概念都不能用来测量个人动机。",
        )}
      </p>
      <References ids={["nietzsche", "schopenhauer", "representation"]} />
      <div className="rs-actions">
        <a className="rs-link" href="#home/7">
          {w("Adaptive Representation", "适应性表征")} →
        </a>
        <a className="rs-link" href="/philosophy/reconstruction#schema">
          {w("Belief graph", "认知图式")} ↗
        </a>
        <a className="rs-link" href="/philosophy/suffering">
          {w("Construction of Suffering", "痛苦的认知建构")} ↗
        </a>
      </div>
      <Memory reading="collision" />
      <p>
        {w(
          "Under educational pressure, a chosen challenge might begin to feel compulsory. Limited autonomy could heighten that tension. Other circumstances could explain the same feelings even without these readings. Sequence alone cannot show what caused distress.",
          "在学业压力下，自选的挑战也可能变得像一项硬性要求。自主空间有限时，这种张力可能更强。即使没有这些阅读，其他处境也可能解释相同的感受。先后顺序不能确定困扰的成因。",
        )}
      </p>
      {s.ready && (
        <Notes
          sheet={s}
          items={{
            context: ["Which circumstances mattered?", "哪些处境可能有影响？"],
            rival: ["What other explanation fits the evidence?", "什么其他解释也符合证据？"],
          }}
        />
      )}
    </section>
  );
}

export function LiteraryContrast({ paired }: { paired: boolean }) {
  const w = useWords();
  return (
    <section className="jm-study">
      <h3 className="serif">
        {paired
          ? w("Two readings in parallel", "两本书并读")
          : w("Howard Roark and Charles Strickland", "霍华德·洛克与查尔斯·思特里克兰德")}
      </h3>
      <p>
        {paired
          ? w(
              "Sisyphus returns to the stone. Strickland returns to the canvas. Both scenes invite a question about the value of doing something without a promise of success. The painter adds a second question. Who else must live with the choice?",
              "西西弗斯走回石头旁，思特里克兰德走回画布前。两个场景都让人追问，没有成功的保证，一件事还值得做吗？画家又引出一个问题。还有谁必须承受这个选择？",
            )
          : w(
              "Both characters value work independently of applause. Roark can defend a design with reasons and risks losing commissions. Strickland describes an urge he can scarcely resist and leaves his family to bear the cost. A choice made independently can still impose on others. Could either man revise his course in response to that fact?",
              "两个人物都看重工作本身，可以不靠掌声维持投入。洛克能给出设计理由，冒着失去委托的风险。思特里克兰德讲述难以抗拒的冲动，留下家人承担代价。独立作出的选择也可能把负担强加给他人。面对这一点，他们愿意改变做法吗？",
            )}
      </p>
      <p className="jm-hint">
        {w(
          "These parallels offer ways to interpret a reading. They leave changes in personal well-being and their causes open.",
          "这些对照提供理解作品的角度。个人状态是否发生变化、为何变化，仍需另外的证据。",
        )}
      </p>
      <div className="rs-actions">
        <a className="rs-link" href="#literature">
          {w("Compare the literary cases", "比较文学案例")} →
        </a>
        <a className="rs-link" href={paired ? "#responsibility" : "#ethics"}>
          {paired ? w("Responsibility audit", "责任审查") : w("Ethical decision sandbox", "伦理决策沙盘")} →
        </a>
      </div>
    </section>
  );
}
