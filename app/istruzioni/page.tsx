import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';

/**
 * Istruzioni page - Instructions page about Sialegno safety standards
 */
export default function IstruzioniPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-sage-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-sage-50 to-sage-100 py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl font-bold text-sage-900 mb-4">
                Istruzioni
              </h1>
              <p className="text-lg text-sage-700">
                Istruzioni pratiche per arredare un albergo senza errori
              </p>
            </div>
          </div>
        </section>

        {/* Main Content Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="max-w-none mb-12 space-y-12">
                <p className="text-lg text-sage-700 leading-relaxed">
                  Scegliere i mobili per un hotel non ha nulla a che vedere con l&apos;arredamento di casa. Una camera d&apos;albergo deve reggere centinaia di ospiti diversi ogni anno, essere rapida da pulire, comoda fin dal primo minuto e in regola con la sicurezza. Qui trovi le regole essenziali, maturate sul campo, per evitare spese inutili e sbagli difficili da correggere dopo il montaggio.
                </p>

                <section className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold text-sage-900">
                    1. Misure della camera e disposizione dei mobili
                  </h2>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Prima di ordinare i mobili conviene verificare la larghezza della parete dove appoggiano i letti. Le misure che lavorano bene senza sprecare spazio sono quattro:
                  </p>
                  <ul className="space-y-2 text-lg text-sage-700 leading-relaxed list-disc pl-6">
                    <li><strong className="text-sage-900">2,90 m</strong> per una matrimoniale fissa;</li>
                    <li><strong className="text-sage-900">3,20 m</strong> per una doppia con letti separabili;</li>
                    <li><strong className="text-sage-900">3,90 m</strong> per una tripla (matrimoniale più letto singolo);</li>
                    <li><strong className="text-sage-900">4,50 m</strong> per una tripla con tre letti singoli.</li>
                  </ul>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Se la stanza ha qualche decina di centimetri di mezzo che non bastano per passare allo schema successivo, meglio cedere quello spazio al bagno: un bagno più comodo alza subito il valore percepito della camera.
                  </p>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Sulla parete del letto ha senso concentrare il colpo d&apos;occhio: una testata importante e ben studiata è ciò che l&apos;ospite ricorda appena apre la porta. La parete di fronte, invece, deve badare solo alla praticità:
                  </p>
                  <ul className="space-y-3 text-lg text-sage-700 leading-relaxed list-disc pl-6">
                    <li>
                      <strong className="text-sage-900">Panca portavaligie</strong> (meglio se doppia) alta circa 45 cm subito vicino all&apos;ingresso, così chi arriva stanco non deve aprire i bagagli per terra.
                    </li>
                    <li>
                      <strong className="text-sage-900">Televisore</strong> centrato rispetto al letto e alla giusta altezza di visione.
                    </li>
                    <li>
                      <strong className="text-sage-900">Piano scrittoio</strong> utilizzabile davvero per lavorare al portatile, con una presa elettrica comoda sopra il piano, senza costringere nessuno a staccare spine sotto il mobile.
                    </li>
                    <li>
                      <strong className="text-sage-900">Armadio essenziale</strong>, non troppo alto e privo di cassetti superflui (che allungano le pulizie e accumulano polvere): bastano un ripiano a 180 cm per cuscini e coperte di scorta, il tubo appendiabiti e un piano basso a 45 cm per capi piegati e cassaforte.
                    </li>
                    <li>
                      <strong className="text-sage-900">Specchio a figura intera</strong> (almeno 35 × 100 cm) e ganci appendiabiti montati all&apos;esterno, per non trasformare la sedia in un guardaroba.
                    </li>
                  </ul>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    La proporzione tra armadio e appoggio valigie cambia in base al tipo di ospite: per chi viaggia per lavoro o soggiorna poche notti serve tanto spazio per i bagagli e un armadio contenuto; per le vacanze lunghe vale l&apos;opposto.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold text-sage-900">
                    2. Camera doppia o matrimoniale: impianti e riposo
                  </h2>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Se vuoi camere flessibili, bisogna predisporre correttamente i punti luce già prima della posa dei mobili. Per separare i due sommier di 40 cm facendo scorrere i comodini di 20 cm per lato, l&apos;interasse degli interruttori deve essere di <strong className="text-sage-900">220 cm</strong> (non 180 cm come nelle abitazioni), altrimenti chi dorme si ritrova con il cuscino sopra le placche elettriche.
                  </p>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Per unire due singoli da 85 cm in un matrimoniale vero senza far sentire la fessura centrale, oggi il sistema più pulito è usare materassi con fascia perimetrale comprimibile stretti dentro un coprimaterasso matrimoniale rigido da 160 cm (non elasticizzato): la leggera compressione li salda in un piano unico.
                  </p>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Anche il materasso merita attenzione: è uno degli elementi che pesano di più sulle recensioni. Le molle mettono d&apos;accordo quasi tutti, mentre schiume e lattice scaldano di più e non piacciono a ogni fascia d&apos;età. Scegli un&apos;altezza del letto agevole e sostituisci i materassi prima che cedano.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold text-sage-900">
                    3. Come sono fatti dentro i mobili per albergo
                  </h2>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Nel contract moderno il legno massello si usa ormai poco sulle linee pulite perché risente dell&apos;umidità e tende a muoversi, richiedendo lavorazioni rustiche o telai classici a piccoli elementi. Per ottenere superfici piane, stabili e ante che chiudono con precisione si usano rivestimenti in vero legno impiallacciato, melaminico o laminato HPL accoppiati a pannelli tecnici scelti punto per punto:
                  </p>
                  <ul className="space-y-3 text-lg text-sage-700 leading-relaxed list-disc pl-6">
                    <li>
                      <strong className="text-sage-900">Truciolare strutturale:</strong> robusto e affidabile, costituisce l&apos;ossatura della maggior parte dei mobili.
                    </li>
                    <li>
                      <strong className="text-sage-900">Tamburato:</strong> leggero perché internamente alleggerito con una griglia in legno, indispensabile per ante molto grandi che devono scorrere senza forzare le cerniere.
                    </li>
                    <li>
                      <strong className="text-sage-900">MDF:</strong> compatto e lavorabile, ottimo per profili sagomati e cornici, ma troppo pesante per fianchi e ante di grandi dimensioni.
                    </li>
                    <li>
                      <strong className="text-sage-900">Multistrato:</strong> composto da fogli incrociati, resiste molto bene all&apos;umidità e resta stabile nel tempo.
                    </li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold text-sage-900">
                    4. Sicurezza antincendio negli arredi
                  </h2>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Nelle strutture ricettive che superano i 25 posti letto (soprattutto in caso di nuova apertura, SCIA o ristrutturazione) oltre alle vie di fuga e alle porte tagliafuoco bisogna rispettare precise norme sugli arredi. Almeno il <strong className="text-sage-900">75%</strong> degli elementi deve essere autoestinguente, cioè capace di spegnersi appena manca la fiamma che lo ha innescato; il restante 25% copre la biancheria a contatto con la pelle, che altrimenti risulterebbe scomoda.
                  </p>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Per gli arredi in legno è richiesta di norma la reazione al fuoco non superiore alla <strong className="text-sage-900">Classe 2</strong> (che scende a Classe 1 in casi particolari come ostelli o strutture con ampie superfici lignee). Quando più materiali vengono assemblati insieme — come nei materassi o negli imbottiti — occorre la certificazione <strong className="text-sage-900">1IM</strong> sul prodotto finito, che verifica anche l&apos;assenza di fumi nocivi. Pretendi sempre certificati chiari e riconducibili ai materiali realmente forniti, perché la responsabilità civile in caso di problemi coinvolge direttamente chi arreda.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold text-sage-900">
                    5. Bagno, silenzio, aria e dettagli che evitano problemi
                  </h2>
                  <ul className="space-y-3 text-lg text-sage-700 leading-relaxed list-disc pl-6">
                    <li>
                      <strong className="text-sage-900">Bagno funzionale:</strong> evita mobili in legno dove ristagna vapore continuo, lasciando spazio a un piano lavabo molto ampio capace di ospitare comodamente due beauty case aperti (anche con un lavandino compatto e facile da igienizzare). Sotto il piano meglio una mensola o panca per gli asciugamani e a parete uno specchio grande a filo piastrella, senza cornici né mensoline scomode da pulire.
                    </li>
                    <li>
                      <strong className="text-sage-900">Acustica:</strong> in camera di solito si cammina scalzi, mentre il vero rumore nasce nei corridoi tra scarpe e valigie con le ruote. Meglio evitare pavimenti flottanti che rimbombano e puntare su superfici fonoassorbenti nei corridoi; tra una stanza e l&apos;altra il problema maggiore sono sempre le vibrazioni a bassa frequenza.
                    </li>
                    <li>
                      <strong className="text-sage-900">Ricambio d&apos;aria:</strong> dove gli impianti sono canalizzati l&apos;aria entra in camera e viene estratta dal bagno (tenuto leggermente in depressione con la porta rifilata o grigliata in basso, così gli odori non escono mai). Con i classici split a parete, invece, è fondamentale collegarli al sensore di finestra aperta e allo spegnimento automatico a camera vuota.
                    </li>
                    <li>
                      <strong className="text-sage-900">Numerazione camere:</strong> va decisa subito su carta, partendo dall&apos;uscita dell&apos;ascensore in ordine lineare (una serie a destra e una a sinistra). Semplifica cantiere, consegne, orientamento degli ospiti e interventi di emergenza.
                    </li>
                    <li>
                      <strong className="text-sage-900">Cassaforte:</strong> non serve a fermare un ladro professionista, ma a tutelare l&apos;hotel dai piccoli furti occasionali. La sua dote più importante è non bloccarsi mai: servono modelli digitali con più chiavi o codici di sblocco d&apos;emergenza per evitare che un cliente perda l&apos;aereo con il passaporto chiuso dentro.
                    </li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-bold text-sage-900">
                    6. Comfort reale e buon senso nella gestione
                  </h2>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Effetti scenografici e lusso appariscente servono a poco se l&apos;ospite non trova una presa vicino al letto o un posto comodo dove poggiare la valigia. Ciò che fa tornare un cliente — e genera buone recensioni — è il comfort silenzioso che lo fa uscire riposato.
                  </p>
                  <p className="text-lg text-sage-700 leading-relaxed">
                    Che tu scelga una linea uniforme e riconoscibile (molto amata da chi viaggia per lavoro) oppure camere con carattere locale per una clientela turistica, i mobili devono sempre assecondare chi gestisce la struttura. Un albergo sano regge solo se all&apos;investimento si affianca una gestione attenta: tariffe flessibili capaci di sfruttare fiere ed eventi senza svendere le camere nei picchi di richiesta, equilibrio tra prenotazioni di gruppo e clienti abituali, servizi essenziali ma curati e un personale che accoglie sempre con rispetto formale per poi adattarsi allo stile dell&apos;ospite.
                  </p>
                </section>
              </div>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-sage-50 p-6 rounded-lg border border-sage-200">
                  <div className="w-12 h-12 bg-sage-200 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-sage-900 mb-3">
                    Sicurezza degli Ospiti
                  </h3>
                  <p className="text-sage-700">
                    Maggiore tempo di evacuazione grazie alla bassa emissione di fumi (<strong className="text-sage-900">s1</strong>) 
                    e all'assenza di gocce ardenti (<strong className="text-sage-900">d0</strong>).
                  </p>
                </div>

                <div className="bg-sage-50 p-6 rounded-lg border border-sage-200">
                  <div className="w-12 h-12 bg-sage-200 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-sage-900 mb-3">
                    Protezione Assicurativa
                  </h3>
                  <p className="text-sage-700">
                    Molte polizze per "Case Vacanza" richiedono standard minimi di sicurezza per coprire i danni a terzi.
                  </p>
                </div>

                <div className="bg-sage-50 p-6 rounded-lg border border-sage-200">
                  <div className="w-12 h-12 bg-sage-200 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-sage-900 mb-3">
                    Valore nel tempo
                  </h3>
                  <p className="text-sage-700">
                    Un mobile ignifugo è un investimento che rispetta già le future normative europee più restrittive.
                  </p>
                </div>
              </div>

              {/* Solution Section */}
              <div className="bg-sage-50 border border-sage-200 rounded-lg p-8 mb-12">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">🛡️</div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-sage-900 mb-4">
                      La nostra soluzione ad Asolo
                    </h2>
                    <p className="text-lg text-sage-700 leading-relaxed">
                      Sia su <a href="https://www.mobiliperalbergo.it" className="text-sage-900 font-semibold hover:text-sage-700 underline" target="_blank" rel="noopener noreferrer">www.mobiliperalbergo.it</a> che su{' '}
                      <a href="https://www.contractdesign.it" className="text-sage-900 font-semibold hover:text-sage-700 underline" target="_blank" rel="noopener noreferrer">www.contractdesign.it</a>, 
                      offriamo la possibilità di produrre i tuoi arredi con il pannello ecologico <strong className="text-sage-900">Sialegno del Gruppo Saviola</strong>. 
                      Design italiano, <strong className="text-sage-900">100% legno riciclato</strong> e la massima sicurezza certificata.
                    </p>
                  </div>
                </div>
              </div>

              {/* PDF Download Section */}
              <div className="bg-white border-2 border-sage-300 rounded-lg p-6 mb-12 text-center">
                <div className="mb-4">
                  <svg className="w-12 h-12 text-sage-700 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-sage-900 mb-3">
                  Documentazione Completa
                </h3>
                <p className="text-sage-700 mb-6">
                  Scarica il documento PDF completo con tutte le informazioni dettagliate
                </p>
                <a
                  href="/Documents/Istruzioni.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sage-900 text-white px-8 py-4 rounded-md hover:bg-sage-800 transition-colors font-medium inline-flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Scarica il PDF Istruzioni
                </a>
              </div>

              {/* CTA Section */}
              <div className="bg-sage-900 text-white rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">
                  Hai bisogno di una consulenza?
                </h3>
                <p className="text-lg text-sage-300 mb-6 leading-relaxed">
                  Vuoi sapere se il tuo progetto Airbnb rispetta i requisiti di sicurezza? 
                  Contattaci per una consulenza gratuita.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:mobiliperalbergo@gmail.com"
                    className="bg-white text-sage-900 px-8 py-4 rounded-md hover:bg-sage-100 transition-colors font-medium inline-flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    mobiliperalbergo@gmail.com
                  </a>
                  <Link
                    href="/contact#contact-form"
                    className="bg-sage-800 text-white px-8 py-4 rounded-md hover:bg-sage-700 transition-colors font-medium inline-flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    Compila il form di contatto
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export async function generateMetadata() {
  const title = 'Istruzioni e Sicurezza Arredi | Mobili per Albergo';
  const description =
    'Linee guida su sicurezza e materiali ignifughi per arredi contract in hotel, B&B e case vacanza.';
  const canonical = 'https://www.mobiliperalbergo.it/istruzioni';
  return { title, description, alternates: { canonical } };
}
