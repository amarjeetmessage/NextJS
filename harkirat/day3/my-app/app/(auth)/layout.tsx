
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
        <div>header of not user</div>
        {children}
        <div>footer of not user</div>
        </body>
    </html>
  );
}
