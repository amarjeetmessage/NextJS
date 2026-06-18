
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
        <div>header of user</div>
        {children}
        <div>footer of user</div>
        </body>
    </html>
  );
}
