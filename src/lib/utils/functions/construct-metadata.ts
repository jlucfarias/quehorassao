import { Metadata } from "next";

export default function constructMetadata(): Metadata {
  return {
    title: "Que horas são?",
    description: "Uma aplicação simples para mostrar a hora atual",
    authors: [
      {
        name: "João Lucas Farias",
        url: "https://github.com/jlucfarias",
      },
    ],
    keywords: [],
    appleWebApp: {
      capable: true,
      title: "Que horas são?",
      statusBarStyle: "black-translucent",
    },
  } satisfies Metadata;
}
