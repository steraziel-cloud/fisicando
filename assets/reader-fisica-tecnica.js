/* Fisica tecnica · fondamenti di termodinamica. */
Object.assign(window.READER_GLOSSARY, {
  'ft-calore': {
    title: 'Calore',
    text: 'Energia trasferita tra un sistema e l’ambiente, o tra due sistemi, a causa di una differenza di temperatura.',
    kind: 'Definizione'
  },
  'ft-lavoro-meccanico': {
    title: 'Lavoro meccanico',
    text: 'Energia trasferita mediante l’azione di una forza lungo uno spostamento, come quando un gas in espansione spinge un pistone.',
    kind: 'Definizione'
  },
  'ft-proprieta-macroscopiche': {
    title: 'Proprietà macroscopiche',
    text: 'Grandezze che descrivono il sistema alla scala a cui lo osserviamo, come pressione, volume e temperatura.',
    kind: 'Definizione'
  },
  'ft-proprieta-statistiche': {
    title: 'Proprietà statistiche dell’insieme',
    text: 'Grandezze che descrivono collettivamente le particelle, come il valore medio di una loro proprietà o la distribuzione dei suoi valori.',
    kind: 'Definizione'
  },
  'ft-turbina-a-vapore': {
    title: 'Turbina a vapore',
    text: 'Macchina in cui il vapore si espande e mette in rotazione un albero, producendo lavoro meccanico.',
    kind: 'Definizione'
  },
  'ft-macchina-termica': {
    title: 'Macchina termica',
    text: 'Nel caso di una macchina motrice, è un dispositivo che opera ciclicamente, riceve calore da una sorgente calda, produce lavoro e cede calore a una sorgente a temperatura più bassa.',
    kind: 'Definizione'
  },
  'ft-motore-termico': {
    title: 'Motore termico',
    text: 'Macchina che riceve energia da una sorgente calda, ne converte una parte in lavoro meccanico e cede calore a una sorgente più fredda. Il rendimento è la frazione dell’energia ricevuta come calore che la macchina restituisce come lavoro utile.',
    kind: 'Definizione'
  },
  'ft-pompa-di-calore': {
    title: 'Pompa di calore',
    text: 'Macchina che, grazie a un apporto di energia, trasferisce calore da una sorgente a temperatura più bassa a un ambiente a temperatura più alta.',
    kind: 'Definizione'
  }
});

window.READER_LESSONS['fisica-tecnica-sistemi'] = {
  title: 'Introduzione alla termodinamica e primi concetti: sistemi, confini e volumi di controllo',
  subtitle: 'Fisica tecnica · Termodinamica generale',
  version: 1,
  status: 'work-in-progress',
  sections: [
    {
      id: 'introduzione-alla-termodinamica',
      title: 'Che cosa studia la termodinamica',
      cards: [
        {
          title: 'Introduzione alla termodinamica',
          hideTitle: true,
          stepMode: 'replace',
          steps: [
            {
              html: `<p>La <strong>termodinamica</strong> è la parte della fisica nata dallo studio dei processi attraverso i quali si può ottenere <button class="rm-keyword" data-term="ft-lavoro-meccanico" type="button">lavoro meccanico</button> fornendo <button class="rm-keyword" data-term="ft-calore" type="button">calore</button>, e dei processi inversi, nei quali il lavoro meccanico può produrre un riscaldamento. Il nome stesso richiama questa origine, poiché deriva dalle parole greche <em>thérmē</em>, «calore», e <em>dýnamis</em>, «potenza», a sottolineare l’interesse iniziale per la possibilità di produrre lavoro meccanico a partire dal calore.</p>`
            },
            {
              html: `<p>Lo studio di questi processi portò alla formulazione di due princìpi fondamentali. Il <strong>primo principio</strong>, alla cui formulazione contribuirono le idee di Mayer e gli esperimenti di Joule, applica la conservazione dell’energia ai fenomeni termici. Nel bilancio di un sistema, il calore e il lavoro rappresentano due modi in cui l’energia può essere trasferita. Il <strong>secondo principio</strong>, formulato da Kelvin e Clausius a partire da idee già presenti nello studio delle <button class="rm-keyword" data-term="ft-macchina-termica" type="button">macchine termiche</button> di Carnot, pone limiti alle trasformazioni possibili e, in particolare, alla frazione del calore ricevuto che una <button class="rm-keyword" data-term="ft-macchina-termica" type="button">macchina termica</button> può convertire in lavoro.</p>`
            },
            {
              html: `<p>Oggi possiamo interpretare i fenomeni termici a partire dal moto disordinato e dalle interazioni di atomi e molecole. Poiché la materia è formata da un numero enorme di particelle, seguirne una per una le posizioni e le velocità è impraticabile. Si ricorre quindi alle <button class="rm-keyword" data-term="ft-proprieta-statistiche" type="button">proprietà statistiche dell’insieme</button>. In un gas, per esempio, possiamo considerare l’energia cinetica media delle molecole oppure stabilire quale frazione di esse ha una velocità compresa in un dato intervallo. Questo approccio <strong>microscopico</strong>, sviluppato grazie ai contributi di Maxwell, Boltzmann e Gibbs, prende il nome di <strong>meccanica statistica</strong> e permette di spiegare come dal comportamento collettivo delle particelle emergano grandezze misurabili come la pressione e la temperatura.</p>`
            },
            {
              html: `<p>La <strong>termodinamica classica</strong> lavora direttamente con le grandezze macroscopiche, come la pressione e la temperatura, di cui la meccanica statistica spiega l’origine microscopica. A partire dal <strong>primo</strong> e dal <strong>secondo principio</strong>, fondati sull’esperienza, ricava relazioni tra le grandezze misurabili e permette di fare previsioni quantitative senza richiedere un modello dettagliato della struttura della materia.</p>`
            },
            {
              html: `<p>Oggi, dunque, la termodinamica studia le <button class="rm-keyword" data-term="ft-proprieta-macroscopiche" type="button">proprietà macroscopiche</button> della materia, le trasformazioni che essa può subire, gli <strong>scambi di energia</strong> che le accompagnano e le condizioni in cui l’energia può passare da una forma a un’altra. Queste conoscenze trovano applicazione sia nello studio di fenomeni naturali, come gli scambi energetici negli organismi viventi, sia nell’analisi, nella progettazione e nel dimensionamento di macchine e impianti. Permettono, per esempio, di calcolare la potenza prodotta da una <button class="rm-keyword" data-term="ft-turbina-a-vapore" type="button">turbina a vapore</button>, valutare il rendimento di un <button class="rm-keyword" data-term="ft-motore-termico" type="button">motore termico</button> oppure stimare l’energia elettrica richiesta da una <button class="rm-keyword" data-term="ft-pompa-di-calore" type="button">pompa di calore</button> per riscaldare un edificio.</p>`
            }
          ]
        }
      ]
    },
    {
      id: 'scegliere-il-confine',
      title: 'Scegliere il confine',
      cards: [
        {
          title: 'Che cosa stai studiando?',
          stepMode: 'replace',
          steps: [
            {
              html: '<p>In un esercizio di Fisica tecnica, prima di scrivere un bilancio scegli che cosa includere nello studio. Il <strong>confine</strong> separa il sistema dall’ambiente. Può coincidere con una parete reale oppure attraversare una tubazione dove vuoi misurare una portata.</p>'
            },
            {
              html: '<p><strong>Sistema chiuso.</strong> Segui una quantità di materia ben definita. Nessuna massa attraversa il confine, ma l’energia può attraversarlo come calore o lavoro. Pensa al gas in un cilindro sigillato con pistone mobile. Il confine si sposta con il pistone e il gas può compiere lavoro.</p>'
            },
            {
              html: '<p><strong>Volume di controllo.</strong> Scegli una regione e osserva che cosa attraversa la sua superficie. Per studiare una turbina, puoi tagliare idealmente i condotti all’ingresso e all’uscita. Il fluido attraversa quelle sezioni e la turbina può erogare lavoro attraverso l’albero.</p>'
            }
          ]
        }
      ]
    },
    {
      id: 'bilancio-di-massa',
      title: 'Da dove passa la massa?',
      cards: [
        {
          title: 'Il bilancio di massa',
          stepMode: 'replace',
          steps: [
            {
              html: '<p>La massa nel volume di controllo aumenta se nell’unità di tempo ne entra più di quanta ne esca. Chiamiamo <strong>portata massica</strong> la massa che attraversa una sezione nell’unità di tempo, misurata in kg/s.</p><math display="block" aria-label="Variazione di massa nel tempo uguale somma delle portate entranti meno somma delle portate uscenti"><mfrac><mrow><mi>d</mi><mi>m</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mo>∑</mo><msub><mover><mi>m</mi><mo>˙</mo></mover><mtext>in</mtext></msub><mo>−</mo><mo>∑</mo><msub><mover><mi>m</mi><mo>˙</mo></mover><mtext>out</mtext></msub></math>'
            },
            {
              html: '<p>In <strong>regime stazionario</strong> le grandezze osservate in punti fissi del volume di controllo sono costanti nel tempo. La massa contenuta resta costante anche se il fluido continua a entrare e uscire. In una turbina con un solo ingresso e una sola uscita, se entrano <strong>2 kg/s</strong>, escono <strong>2 kg/s</strong>.</p>'
            }
          ]
        }
      ],
      quiz: {
        questions: [
          {
            question: 'Il gas in un cilindro sigillato solleva un pistone mobile. Come lo descrivi?',
            options: [
              'Sistema chiuso, con possibile scambio di lavoro.',
              'Sistema aperto, perché il pistone si muove.',
              'Sistema isolato, perché il gas resta nel cilindro.'
            ],
            answer: 0,
            feedback: 'La massa del gas resta nel cilindro. Il confine si muove e il gas compie lavoro sul pistone.'
          },
          {
            question: 'Da un recipiente entrano 3 kg/s e ne escono 2 kg/s. Come varia la massa contenuta?',
            options: ['Diminuisce di 1 kg ogni secondo.', 'Resta costante.', 'Aumenta di 1 kg ogni secondo.'],
            answer: 2,
            feedback: 'Ogni secondo entra 1 kg in più di quanto esce. Quella massa si accumula nel recipiente.'
          }
        ]
      }
    }
  ]
};
