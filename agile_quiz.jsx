import { useState } from "react";

const questions = [
  {
    category: "Fondamentaux",
    question: "Qu'est-ce que le génie logiciel vise à garantir ?",
    options: [
      "Uniquement que le logiciel respecte sa spécification",
      "Que la spécification répond aux besoins réels, que le logiciel respecte sa spécification, et que les coûts et délais sont respectés",
      "Uniquement que les délais de réalisation sont respectés",
      "Uniquement que les coûts alloués sont respectés"
    ],
    answer: 1,
    explanation: "Le génie logiciel vise à garantir que la spécification répond aux besoins, que le logiciel respecte sa spécification, et que coûts et délais sont respectés."
  },
  {
    category: "Modèles Classiques",
    question: "Dans le modèle en cascade, que se passe-t-il lorsqu'une phase se termine ?",
    options: [
      "On revient systématiquement à la phase précédente",
      "Elle produit des documents soumis à revue et on ne passe à la suivante que si satisfaisants",
      "On passe directement au codage",
      "On livre immédiatement au client"
    ],
    answer: 1,
    explanation: "Chaque phase du modèle en cascade se termine par des documents soumis à revue approfondie. On ne passe à la phase suivante que s'ils sont jugés satisfaisants."
  },
  {
    category: "Modèles Classiques",
    question: "Quelle est la principale caractéristique du modèle en V ?",
    options: [
      "Il n'a aucune phase de validation",
      "Chaque phase de développement est associée à une phase de validation correspondante",
      "Il est purement linéaire sans aucune validation",
      "Il se concentre uniquement sur le codage"
    ],
    answer: 1,
    explanation: "Le modèle en V associe chaque phase de développement à une phase de validation : besoins ↔ validation finale, spécifications ↔ validation fonctionnelle, etc."
  },
  {
    category: "Modèles Itératifs",
    question: "Dans le modèle incrémental, comment est délivré le produit ?",
    options: [
      "En une seule livraison complète",
      "En plusieurs fois, en le complétant au fur et à mesure",
      "Seulement sous forme de documentation",
      "Après validation complète du client"
    ],
    answer: 1,
    explanation: "Dans le modèle incrémental, le produit est délivré en plusieurs fois de manière incrémentale, en profitant de l'expérimentation opérationnelle des incréments précédents."
  },
  {
    category: "Modèles Itératifs",
    question: "Quelles sont les 4 phases du modèle en spirale ?",
    options: [
      "Analyse, Conception, Codage, Test",
      "Planification, Développement, Livraison, Maintenance",
      "Détermination des objectifs, Identification des risques, Développement et test, Planification de la prochaine itération",
      "Expression des besoins, Spécification, Implémentation, Validation"
    ],
    answer: 2,
    explanation: "Le modèle en spirale comporte 4 phases : Détermination des objectifs, Identification et évaluation des risques, Développement et test, Planification de la prochaine itération."
  },
  {
    category: "Méthodes Agiles",
    question: "En quelle année le Manifeste Agile a-t-il été rédigé ?",
    options: ["1995", "1999", "2001", "2005"],
    answer: 2,
    explanation: "En 2001, 17 personnes ont rédigé le Manifeste Agile qui définit les valeurs fondamentales du développement agile."
  },
  {
    category: "Méthodes Agiles",
    question: "Quelles sont les 4 valeurs du Manifeste Agile ?",
    options: [
      "Documentation, Processus, Contrats, Plan",
      "Individus et interactions, Logiciel fonctionnel, Collaboration client, Réagir aux changements",
      "Tests, Codage, Conception, Livraison",
      "Vitesse, Qualité, Coût, Délai"
    ],
    answer: 1,
    explanation: "Les 4 valeurs agiles : Individus et interactions > processus et outils, Logiciel fonctionnel > documentation massive, Collaboration client > négociation de contrats, Réagir aux changements > suivre un plan."
  },
  {
    category: "SCRUM",
    question: "Quelle est la taille recommandée d'une équipe Scrum ?",
    options: ["2-3 personnes", "5-9 personnes", "10-15 personnes", "20+ personnes"],
    answer: 1,
    explanation: "Scrum recommande des équipes de 5 à 9 personnes (certaines sources mentionnent 8 personnes)."
  },
  {
    category: "SCRUM",
    question: "Qu'est-ce que le Product Backlog dans Scrum ?",
    options: [
      "Un rapport d'avancement quotidien",
      "Une liste priorisée d'exigences, d'histoires et de fonctionnalités souhaitées par le client",
      "Le résultat d'un sprint",
      "Un outil de suivi des bugs"
    ],
    answer: 1,
    explanation: "Le Product Backlog est une liste priorisée d'exigences, d'histoires, de caractéristiques que le client veut, décrites selon sa terminologie."
  },
  {
    category: "SCRUM",
    question: "Quels sont les 3 rôles principaux dans Scrum ?",
    options: [
      "Chef de projet, Développeur, Testeur",
      "Product Owner, Scrum Master, Équipe de développement",
      "Client, Manager, Programmeur",
      "Analyste, Architecte, Codeur"
    ],
    answer: 1,
    explanation: "Les 3 rôles Scrum sont : Product Owner (définit les exigences), Scrum Master (facilite le processus), et l'Équipe de développement."
  },
  {
    category: "SCRUM",
    question: "Quelle est la durée typique d'un Sprint en Scrum ?",
    options: ["1 jour", "1 semaine", "4 semaines", "3 mois"],
    answer: 2,
    explanation: "Un Sprint Scrum dure typiquement 4 semaines (un mois), bien que certaines équipes utilisent des sprints plus courts."
  },
  {
    category: "XP - Extreme Programming",
    question: "Qui a inventé la méthode Extreme Programming ?",
    options: [
      "Jeff Sutherland et Ken Schwaber",
      "Kent Beck, Ward Cunningham et Ron Jeffries",
      "Martin Fowler et Alistair Cockburn",
      "Linus Torvalds et Bill Gates"
    ],
    answer: 1,
    explanation: "La méthode Extreme Programming a été inventée par Kent Beck, Ward Cunningham et Ron Jeffries, notamment lors du projet Chrysler C3."
  },
  {
    category: "XP - Extreme Programming",
    question: "Quelles sont les 5 valeurs fondamentales de la méthode XP ?",
    options: [
      "Rapidité, Qualité, Budget, Délai, Satisfaction",
      "Communication, Simplicité, Retour d'information, Courage, Respect",
      "Planification, Exécution, Vérification, Action, Amélioration",
      "Tests, Codage, Refactoring, Documentation, Livraison"
    ],
    answer: 1,
    explanation: "Les 5 valeurs XP sont : Communication (bidirectionnelle), Simplicité (code le plus simple), Retour d'information (feedback), Courage (refactoring), Respect (entre membres)."
  },
  {
    category: "XP - Extreme Programming",
    question: "Qu'est-ce que la 'Programmation en binôme' (Pair Programming) dans XP ?",
    options: [
      "Deux équipes qui développent le même projet en parallèle",
      "Deux développeurs travaillent systématiquement à deux sur la même machine",
      "Un développeur et un client qui travaillent ensemble",
      "Un manager qui supervise un développeur"
    ],
    answer: 1,
    explanation: "La programmation en binôme est une pratique XP où deux développeurs travaillent systématiquement sur la même machine, collaborant activement pour résoudre les problèmes."
  },
  {
    category: "XP - Extreme Programming",
    question: "Quel est l'objectif principal de la méthode XP ?",
    options: [
      "Augmenter le nombre de développeurs",
      "Réduire le coût du changement",
      "Produire plus de documentation",
      "Allonger les cycles de développement"
    ],
    answer: 1,
    explanation: "L'objectif principal de XP est de réduire le coût du changement, en permettant aux équipes de s'adapter facilement aux nouvelles exigences."
  },
  {
    category: "Scrum vs XP",
    question: "Quelle est la différence de durée d'itération entre Scrum et XP ?",
    options: [
      "Scrum: 2 semaines, XP: 4 semaines",
      "Scrum: 4 semaines, XP: 2 semaines",
      "Scrum et XP: 2 semaines tous les deux",
      "Scrum: 1 semaine, XP: 4 semaines"
    ],
    answer: 1,
    explanation: "Selon le tableau comparatif du cours, Scrum a des itérations de 4 semaines alors que XP a des itérations de 2 semaines."
  },
  {
    category: "Scrum vs XP",
    question: "Lequel de Scrum ou XP supporte les équipes virtuelles ?",
    options: [
      "XP uniquement",
      "Scrum uniquement",
      "Les deux",
      "Ni l'un ni l'autre"
    ],
    answer: 1,
    explanation: "Selon le tableau comparatif du cours, Scrum supporte les équipes virtuelles (Virtual team support: ✓) contrairement à XP (✗)."
  },
  {
    category: "XP - Phases",
    question: "Quelles sont les 5 phases du cycle de vie XP ?",
    options: [
      "Analyse, Conception, Codage, Test, Déploiement",
      "Exploration, Planification, Itérations à libération, Mise en production, Maintenance et mort",
      "Sprint, Review, Retrospective, Planning, Daily",
      "Besoins, Spécification, Architecture, Implémentation, Validation"
    ],
    answer: 1,
    explanation: "Le cycle de vie XP comprend : Exploration (quelques semaines/mois), Planification, Itérations à libération, Mise en production, puis Maintenance et mort."
  },
  {
    category: "Méthodes Agiles",
    question: "Selon le Manifeste Agile, quelle est la bonne stratégie de planification ?",
    options: [
      "Planifier exhaustivement sur 5 ans",
      "Ne jamais planifier",
      "Planifier très court (2 semaines à 1 mois), détaillé pour la semaine, rigoureux sur 3 mois, vague au-delà",
      "Utiliser uniquement des diagrammes GANTT"
    ],
    answer: 2,
    explanation: "Selon le cours, la meilleure stratégie agile est de planifier très court (2 semaines à 1 mois), avec des plannings détaillés pour la semaine à venir, rigoureux pour 3 mois et très vagues au-delà."
  },
  {
    category: "Modèles Classiques",
    question: "Quand utiliser le modèle en cascade ?",
    options: [
      "Quand les besoins sont instables et évoluent fréquemment",
      "Quand les besoins sont bien définis, stables et peu susceptibles de changer",
      "Pour des projets avec une technologie inconnue",
      "Quand on veut des livraisons très fréquentes"
    ],
    answer: 1,
    explanation: "Le modèle en cascade est approprié quand les besoins sont bien définis, stables et peu susceptibles de changer durant le développement."
  }
];

const categoryColors = {
  "Fondamentaux": "#6366f1",
  "Modèles Classiques": "#0ea5e9",
  "Modèles Itératifs": "#8b5cf6",
  "Méthodes Agiles": "#10b981",
  "SCRUM": "#f59e0b",
  "XP - Extreme Programming": "#ef4444",
  "XP - Phases": "#ec4899",
  "Scrum vs XP": "#14b8a6"
};

export default function AgileQuiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [started, setStarted] = useState(false);

  const q = questions[currentQ];
  const catColor = categoryColors[q?.category] || "#6366f1";

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    const correct = idx === q.answer;
    if (correct) setScore(s => s + 1);
    setAnswers(a => [...a, { correct, question: q.question }]);
  };

  const handleNext = () => {
    if (currentQ + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  };

  const restart = () => {
    setCurrentQ(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setFinished(false);
    setAnswers([]);
    setStarted(false);
  };

  const pct = Math.round((score / questions.length) * 100);

  if (!started) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Georgia', serif",
        padding: "2rem"
      }}>
        <div style={{
          maxWidth: 600,
          width: "100%",
          textAlign: "center",
          color: "white"
        }}>
          <div style={{
            fontSize: "4rem",
            marginBottom: "1rem",
            filter: "drop-shadow(0 0 20px rgba(99,102,241,0.8))"
          }}>⚡</div>
          <h1 style={{
            fontSize: "2.8rem",
            fontWeight: "bold",
            marginBottom: "0.5rem",
            background: "linear-gradient(90deg, #a78bfa, #60a5fa, #34d399)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Quiz Méthodes Agiles
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
            Pr. Rachida AIT ABDELOUAHID
          </p>
          <div style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
            margin: "2rem 0",
          }}>
            {[
              { label: "20 Questions", icon: "📋" },
              { label: "8 Catégories", icon: "🏷️" },
              { label: "Score Final", icon: "🏆" }
            ].map(item => (
              <div key={item.label} style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 12,
                padding: "0.8rem 1.4rem",
                fontSize: "0.95rem",
                color: "#e2e8f0"
              }}>
                {item.icon} {item.label}
              </div>
            ))}
          </div>
          <div style={{
            display: "flex",
            gap: "0.5rem",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "2rem"
          }}>
            {Object.entries(categoryColors).map(([cat, color]) => (
              <span key={cat} style={{
                background: color + "33",
                border: `1px solid ${color}66`,
                color: color,
                borderRadius: 20,
                padding: "3px 10px",
                fontSize: "0.78rem",
                fontFamily: "monospace"
              }}>{cat}</span>
            ))}
          </div>
          <button
            onClick={() => setStarted(true)}
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "white",
              border: "none",
              borderRadius: 14,
              padding: "1rem 3rem",
              fontSize: "1.2rem",
              cursor: "pointer",
              fontFamily: "'Georgia', serif",
              boxShadow: "0 0 30px rgba(99,102,241,0.5)",
              transition: "transform 0.15s",
            }}
            onMouseOver={e => e.target.style.transform = "scale(1.05)"}
            onMouseOut={e => e.target.style.transform = "scale(1)"}
          >
            Commencer le Quiz
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    const grade = pct >= 80 ? "Excellent ! 🎉" : pct >= 60 ? "Bien ! 👍" : pct >= 40 ? "Passable 😐" : "À revoir 📚";
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Georgia', serif",
        padding: "2rem"
      }}>
        <div style={{ maxWidth: 580, width: "100%", color: "white" }}>
          <div style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 20,
            padding: "2.5rem",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>
              {pct >= 80 ? "🏆" : pct >= 60 ? "🥈" : pct >= 40 ? "🥉" : "📚"}
            </div>
            <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem", color: "#e2e8f0" }}>{grade}</h2>
            <div style={{
              fontSize: "4rem",
              fontWeight: "bold",
              background: "linear-gradient(90deg, #a78bfa, #60a5fa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              margin: "1rem 0"
            }}>
              {score}/{questions.length}
            </div>
            <div style={{
              background: "rgba(0,0,0,0.3)",
              borderRadius: 10,
              height: 12,
              marginBottom: "1.5rem",
              overflow: "hidden"
            }}>
              <div style={{
                height: "100%",
                width: `${pct}%`,
                background: pct >= 80 ? "linear-gradient(90deg, #10b981, #34d399)" :
                             pct >= 60 ? "linear-gradient(90deg, #f59e0b, #fbbf24)" :
                             "linear-gradient(90deg, #ef4444, #f87171)",
                borderRadius: 10,
                transition: "width 1s ease"
              }} />
            </div>
            <p style={{ color: "#94a3b8", marginBottom: "2rem" }}>{pct}% de bonnes réponses</p>
            <div style={{ textAlign: "left", marginBottom: "2rem" }}>
              <h3 style={{ color: "#a78bfa", marginBottom: "1rem", fontSize: "1rem" }}>
                Récapitulatif des réponses :
              </h3>
              <div style={{ maxHeight: 200, overflowY: "auto" }}>
                {answers.map((a, i) => (
                  <div key={i} style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    marginBottom: "0.5rem",
                    fontSize: "0.85rem",
                    color: "#cbd5e1"
                  }}>
                    <span style={{ color: a.correct ? "#34d399" : "#f87171", flexShrink: 0, marginTop: 2 }}>
                      {a.correct ? "✓" : "✗"}
                    </span>
                    <span style={{ opacity: 0.8, lineHeight: 1.4 }}>{a.question}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={restart}
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "white",
                border: "none",
                borderRadius: 12,
                padding: "0.9rem 2.5rem",
                fontSize: "1.1rem",
                cursor: "pointer",
                fontFamily: "'Georgia', serif",
                boxShadow: "0 0 20px rgba(99,102,241,0.4)"
              }}
            >
              Recommencer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Georgia', serif",
      padding: "1.5rem"
    }}>
      <div style={{ maxWidth: 680, width: "100%", color: "white" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <span style={{
            background: catColor + "33",
            border: `1px solid ${catColor}66`,
            color: catColor,
            borderRadius: 20,
            padding: "4px 14px",
            fontSize: "0.82rem"
          }}>{q.category}</span>
          <span style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
            {currentQ + 1} / {questions.length}
          </span>
          <span style={{ color: "#34d399", fontSize: "0.9rem", fontWeight: "bold" }}>
            Score: {score}
          </span>
        </div>

        {/* Progress bar */}
        <div style={{
          background: "rgba(255,255,255,0.1)",
          borderRadius: 10,
          height: 6,
          marginBottom: "2rem",
          overflow: "hidden"
        }}>
          <div style={{
            height: "100%",
            width: `${((currentQ) / questions.length) * 100}%`,
            background: `linear-gradient(90deg, ${catColor}, #a78bfa)`,
            borderRadius: 10,
            transition: "width 0.4s ease"
          }} />
        </div>

        {/* Question Card */}
        <div style={{
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 20,
          padding: "2rem",
          marginBottom: "1.5rem",
          backdropFilter: "blur(10px)"
        }}>
          <h2 style={{
            fontSize: "1.15rem",
            lineHeight: 1.6,
            color: "#f1f5f9",
            margin: 0,
            fontWeight: "normal"
          }}>
            {q.question}
          </h2>
        </div>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
          {q.options.map((opt, idx) => {
            let bg = "rgba(255,255,255,0.05)";
            let border = "1px solid rgba(255,255,255,0.12)";
            let color = "#cbd5e1";
            let icon = null;
            if (selected !== null) {
              if (idx === q.answer) {
                bg = "rgba(16,185,129,0.15)";
                border = "1px solid #10b981";
                color = "#34d399";
                icon = "✓";
              } else if (idx === selected && selected !== q.answer) {
                bg = "rgba(239,68,68,0.15)";
                border = "1px solid #ef4444";
                color = "#f87171";
                icon = "✗";
              }
            }
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                style={{
                  background: bg,
                  border,
                  borderRadius: 12,
                  padding: "0.9rem 1.2rem",
                  textAlign: "left",
                  cursor: selected === null ? "pointer" : "default",
                  color,
                  fontSize: "0.95rem",
                  fontFamily: "'Georgia', serif",
                  lineHeight: 1.5,
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.8rem"
                }}
                onMouseOver={e => {
                  if (selected === null) e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                }}
                onMouseOut={e => {
                  if (selected === null) e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }}
              >
                {icon && <span style={{ fontWeight: "bold", fontSize: "1.1rem", flexShrink: 0 }}>{icon}</span>}
                <span style={{
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 6,
                  padding: "2px 8px",
                  fontSize: "0.8rem",
                  flexShrink: 0,
                  fontFamily: "monospace"
                }}>
                  {String.fromCharCode(65 + idx)}
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div style={{
            background: selected === q.answer ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
            border: `1px solid ${selected === q.answer ? "#10b981" : "#ef4444"}44`,
            borderRadius: 14,
            padding: "1.2rem",
            marginBottom: "1.5rem",
            fontSize: "0.9rem",
            color: "#e2e8f0",
            lineHeight: 1.6
          }}>
            <strong style={{ color: selected === q.answer ? "#34d399" : "#f87171" }}>
              {selected === q.answer ? "✓ Correct !" : "✗ Incorrect."}
            </strong>{" "}
            {q.explanation}
          </div>
        )}

        {/* Next Button */}
        {selected !== null && (
          <button
            onClick={handleNext}
            style={{
              width: "100%",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "white",
              border: "none",
              borderRadius: 14,
              padding: "1rem",
              fontSize: "1.05rem",
              cursor: "pointer",
              fontFamily: "'Georgia', serif",
              boxShadow: "0 0 20px rgba(99,102,241,0.35)",
              transition: "transform 0.15s"
            }}
            onMouseOver={e => e.target.style.transform = "scale(1.01)"}
            onMouseOut={e => e.target.style.transform = "scale(1)"}
          >
            {currentQ + 1 >= questions.length ? "Voir les résultats →" : "Question suivante →"}
          </button>
        )}
      </div>
    </div>
  );
}
