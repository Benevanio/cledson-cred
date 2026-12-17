export const config = {
  nome: "Cledson Cred",
  whatsappNumero: "5579996385417",
  whatsappExibicao: "(79) 99638-5417",
  instagram: "cledson_jc",
  instagramUrl: "https://instagram.com/cledson_jc",
  cidade: "Porto da Folha",
  estado: "SE",
  povoado: "Povoado Linda França",
  localAtendimento: "Povoado Linda França, Porto da Folha/SE",
  // Troque pela URL real quando o site tiver domínio próprio.
  siteUrl: "https://cledsoncred.com.br",

} as const;

export function linkWhatsApp(mensagem: string): string {
  return `https://wa.me/${config.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

export const mensagemSimulacao =
  "Olá, Cledson! Vi o site da Cledson Cred e quero fazer uma simulação pra transformar o limite do meu cartão em dinheiro.";

export function formatarBRL(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
