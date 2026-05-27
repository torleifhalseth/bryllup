import StyledComponentsRegistry from "./registry";

export const metadata = {
  title: "Bryllup",
  description: "Mathilde og Torleif gifter seg",
  manifest: "/manifest.json",
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html lang="nb">
      <head>
        <link
          href="https://fonts.googleapis.com/css?family=Roboto+Mono:300,400,500"
          rel="stylesheet"
        />
      </head>
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
