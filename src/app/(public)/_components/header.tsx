import AuthDialog from "./auth-dialog";

export default function Header() {
  return (
    <header className="flex item-center justify-between mt-8 pb-3 border-b px-3">
      <h1 className="font-semibold tracking-wider italic text-lg">
        Dev<span className="text-primary">port</span>
      </h1>
      <AuthDialog>Get Started</AuthDialog>
    </header>
  );
}
