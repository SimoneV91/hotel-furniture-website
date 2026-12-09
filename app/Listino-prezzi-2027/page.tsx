import Header from '../components/Header';
import Footer from '../components/Footer';

type PriceRow = {
  article: string;
  specs: string;
  price: string;
};

const nightZone: PriceRow[] = [
  {
    article: 'Testata in legno',
    specs: 'Da cm 300×110, spessore 5 cm, con vano tecnico elettrificato e cornice da cm 10.',
    price: '€ 377',
  },
  {
    article: 'Testata ecopelle ignifuga',
    specs: 'Da cm 300×130, spessore 5 cm, con vano tecnico elettrificato.',
    price: '€ 980',
  },
  {
    article: 'Testata ecopelle ignifuga',
    specs: 'Da cm 300×165, spessore 5 cm, con vano tecnico elettrificato.',
    price: '€ 1.080',
  },
  {
    article: 'Comodino in melaminico',
    specs: 'Versione standard coordinabile.',
    price: '€ 90',
  },
  {
    article: 'Comodino Premium',
    specs: 'Realizzato in spessore cm 3,5.',
    price: '€ 152',
  },
  {
    article: 'Scrivania in melaminico',
    specs: 'Lunghezza cm 90.',
    price: '€ 135',
  },
  {
    article: 'Scrivania Premium',
    specs: 'Spessore cm 3,5 da cm 135 con base frigo integrata.',
    price: '€ 577',
  },
  {
    article: 'Scrivania Premium con boiserie',
    specs: 'Spessore cm 3,5 da cm 135 con base frigo e boiserie retro TV.',
    price: '€ 777',
  },
];

const containers: PriceRow[] = [
  {
    article: 'Posavaligie',
    specs: 'Con grucce in metallo cromato, specchio a figura intera e protezioni in alluminio (90×200×45 cm).',
    price: '€ 296',
  },
  {
    article: 'Armadio a 2 ante',
    specs: 'Con piedini regolabili, silenziatore ante, due ripiani e cassaforte digitale 2 passa-par-tout (90×60/45×200 cm).',
    price: '€ 442',
  },
  {
    article: 'Cabina armadio aperto',
    specs: 'In spessore cm 3,5 su misura cliente (vano guanciale, appendiabiti 225, posavaligie, cassaforte, capi piegati, scarpe).',
    price: '€ 1.080',
  },
  {
    article: 'Sommier singolo in alluminio o legno',
    specs: 'Dimensioni 80/90 × 190/200 cm.',
    price: '€ 179 / € 177',
  },
  {
    article: 'Sommier singolo in ecopelle ignifugo',
    specs: 'Dimensioni 80/90 × 190/200 cm.',
    price: '€ 300',
  },
  {
    article: 'Sommier matrimoniale in ecopelle ignifugo',
    specs: 'Dimensioni 162 × 190/200 cm.',
    price: '€ 396',
  },
  {
    article: 'Sedia in ecopelle',
    specs: 'Disponibile nei colori topo o bianca.',
    price: '€ 135',
  },
];

const discounts = [
  { range: 'Per ordini inferiori a 10 camere', discount: 'NETTO' },
  { range: 'Per ordini da 10 a 20 camere', discount: '6%' },
  { range: 'Per ordini da 15 a 25 camere', discount: '10%' },
  { range: 'Per ordini da 20 a 30 camere', discount: '12%' },
  { range: 'Per ordini superiori a 25 camere', discount: '15%' },
];

function PriceTable({ rows }: { rows: PriceRow[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-sage-200">
      <table className="w-full min-w-[640px] text-left">
        <thead className="bg-sage-900 text-white">
          <tr>
            <th className="px-4 py-3 text-sm font-semibold w-[28%]">Articolo</th>
            <th className="px-4 py-3 text-sm font-semibold">Caratteristiche tecniche e dimensioni</th>
            <th className="px-4 py-3 text-sm font-semibold text-right whitespace-nowrap">Prezzo unitario</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.article}-${row.price}`} className="border-t border-sage-200 odd:bg-white even:bg-sage-50">
              <td className="px-4 py-4 font-semibold text-sage-900 align-top">{row.article}</td>
              <td className="px-4 py-4 text-sage-700 align-top">{row.specs}</td>
              <td className="px-4 py-4 font-semibold text-sage-900 text-right whitespace-nowrap align-top">{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ListinoPrezzi2027Page() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-sage-50">
        <section className="bg-gradient-to-br from-sage-50 to-sage-100 py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl sm:text-5xl font-bold text-sage-900 mb-4">
                Listino prezzi 2027
              </h1>
              <p className="text-lg text-sage-700">
                Prezzi unitari di testate, comodini, scrivanie, contenitori, sommier e sedute.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-sage-900">
                Zona notte — testate, comodini e scrivanie
              </h2>
              <PriceTable rows={nightZone} />
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-sage-900">
                Contenitori, sommier e sedute
              </h2>
              <PriceTable rows={containers} />
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-sage-900">
                Scala sconti per quantità
              </h2>
              <div className="overflow-x-auto rounded-lg border border-sage-200">
                <table className="w-full min-w-[640px] text-left">
                  <thead className="bg-sage-900 text-white">
                    <tr>
                      <th className="px-4 py-3 text-sm font-semibold">Fascia d&apos;ordine</th>
                      <th className="px-4 py-3 text-sm font-semibold text-right">Sconto applicato</th>
                    </tr>
                  </thead>
                  <tbody>
                    {discounts.map((row) => (
                      <tr key={row.range} className="border-t border-sage-200 odd:bg-white even:bg-sage-50">
                        <td className="px-4 py-4 text-sage-700">{row.range}</td>
                        <td className="px-4 py-4 font-semibold text-sage-900 text-right">{row.discount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
  const title = 'Listino prezzi 2027 | Mobili per Albergo';
  const description =
    'Listino prezzi 2027: testate, comodini, scrivanie, armadi, sommier, sedute e scala sconti per quantità.';
  const canonical = 'https://www.mobiliperalbergo.it/Listino-prezzi-2027';
  return { title, description, alternates: { canonical } };
}
