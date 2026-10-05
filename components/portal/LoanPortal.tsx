'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, BriefcaseBusiness, CarFront, CircleDollarSign, FileCheck2, HandCoins, Landmark, Lightbulb, LockKeyhole, PiggyBank, ReceiptText, ShieldCheck, Sparkles, WalletCards } from 'lucide-react';

const requests = [
  ['FGTS — Antecipação','Antecipe suas parcelas do saque-aniversário',PiggyBank,'https://bossbankltda.wixforms.com/f/7490101350156469272'],['Crédito Pessoal','Recursos para realizar seus planos',WalletCards,'https://bossbankltda.wixforms.com/f/7490114865755849761'],['INSS','Crédito consignado para beneficiários',Landmark,'https://bossbankltda.wixforms.com/f/7490122019246179348'],['SIAPE','Soluções para servidor federal',BriefcaseBusiness,'https://bossbankltda.wixforms.com/f/7490244898805777449'],['Consignado CLT','Crédito com desconto em folha',HandCoins,'https://bossbankltda.wixforms.com/f/7490125988798399519'],['Consignado Funcionário Municipal','Condições para servidores municipais',Landmark,'https://bossbankltda.wixforms.com/f/7490231334510527571'],['Consórcio','Planeje sua próxima conquista',CircleDollarSign,'https://bossbankltda.wixforms.com/f/7490232511348343866'],['Capital de Giro','Fôlego financeiro para sua empresa',BriefcaseBusiness,'https://bossbankltda.wixforms.com/f/7490232937829368891'],['CDC Veículos','Seu veículo novo começa aqui',CarFront,'https://bossbankltda.wixforms.com/f/7490234298985874485'],['Crédito Imóvel em Garantia','Use seu imóvel a seu favor',LockKeyhole,'https://bossbankltda.wixforms.com/f/7490235655612531751'],['Crédito Conta de Luz','Crédito simples e acessível',Lightbulb,'https://bossbankltda.wixforms.com/f/7490237943269819441'],['Crédito Licitação','Apoio para vender ao poder público',FileCheck2,'https://bossbankltda.wixforms.com/f/7490239254472164402'],['Garantia Processo Fiscal','Segurança para suas operações',ShieldCheck,'https://bossbankltda.wixforms.com/f/7490241670861030440'],['Proteção Veicular','Proteção para seguir em frente',CarFront,'https://bossbankltda.wixforms.com/f/7490243309659489337'],['Antecipação de Recebíveis','Transforme vendas futuras em caixa',ReceiptText,'https://bossbankltda.wixforms.com/f/7490244442339673146'],
] as const;
const productSlugs: Record<string, string> = {
  'FGTS — Antecipação': 'fgts', 'Crédito Pessoal': 'credito-pessoal', INSS: 'inss', SIAPE: 'siape', 'Consignado CLT': 'consignado-clt', 'Consignado Funcionário Municipal': 'consignado-funcionario-municipal', Consórcio: 'consorcio', 'Capital de Giro': 'capital-de-giro', 'CDC Veículos': 'cdc-veiculos', 'Crédito Imóvel em Garantia': 'credito-imovel-em-garantia', 'Crédito Conta de Luz': 'credito-conta-de-luz', 'Crédito Licitação': 'credito-licitacao', 'Garantia Processo Fiscal': 'garantia-processo-fiscal', 'Proteção Veicular': 'protecao-veicular', 'Antecipação de Recebíveis': 'antecipacao-de-recebiveis',
};

export default function LoanPortal() {
  const searchParams = useSearchParams();
  const [selectedRequest, setSelectedRequest] = useState<(typeof requests)[number] | null>(null);

  useEffect(() => {
    const product = searchParams.get('produto');
    const request = requests.find(([label]) => productSlugs[label] === product) ?? null;
    setSelectedRequest(request);
  }, [searchParams]);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedRequest(null);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = selectedRequest ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [selectedRequest]);

  return <main className="loan-portal"><div className="loan-portal__glow loan-portal__glow--one"/><div className="loan-portal__glow loan-portal__glow--two"/><div className="loan-portal__grid"/><div className="loan-portal__content">
    <header className="loan-portal__header" aria-hidden="true" />
    <section className="loan-portal__intro"><div className="loan-portal__eyebrow">BOSS LEDGER</div><h1>Central de Solicitações de Crédito Boss</h1><p>Encontre a melhor solução de crédito para você e solicite em poucos passos.</p></section>
    <section className="loan-portal__panel" aria-label="Opções de crédito"><div className="loan-portal__panel-heading"><div><span>Escolha uma modalidade</span></div></div><div className="loan-portal__cards">{requests.map(([label, description, Icon, href]) => <button type="button" className="loan-card" onClick={() => setSelectedRequest(requests.find((request) => request[0] === label) ?? null)} key={label}><span className="loan-card__icon"><Icon size={19} strokeWidth={1.7}/></span><span className="loan-card__copy"><strong>{label}</strong><small>{description}</small></span><span className="loan-card__arrow"><ArrowUpRight size={17}/></span><span className="loan-card__shine"/></button>)}</div></section>
    <footer className="loan-portal__footer"><span><ShieldCheck size={14}/> Seus dados são tratados com segurança</span><span>© 2026 Boss Ledger</span></footer>
    {selectedRequest ? <div className="loan-modal" role="presentation" onClick={() => setSelectedRequest(null)}><div className="loan-modal__window" role="dialog" aria-modal="true" aria-label={`Formulário de ${selectedRequest[0]}`} onClick={(event) => event.stopPropagation()}><div className="loan-modal__header"><div><span>Solicitação de crédito</span><strong>{selectedRequest[0]}</strong></div><button type="button" className="loan-modal__close" onClick={() => setSelectedRequest(null)} aria-label="Fechar formulário">×</button></div><div className="loan-modal__frame-shell"><iframe className="loan-modal__iframe" src={selectedRequest[3]} title={`Formulário de ${selectedRequest[0]}`} /></div></div></div> : null}
  </div></main>;
}









