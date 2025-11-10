import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FcGoogle } from "react-icons/fc";
import { FiGithub } from "react-icons/fi";

interface AuthDialog {
  children: React.ReactNode;
  size?: "default" | "sm" | "lg" | "icon";
}

export default function AuthDialog({ children, size = "default" }: AuthDialog) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size={size}>{children}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-xl">
            Continue with Github or Google
          </DialogTitle>
          <DialogDescription>
            Login with Github or Google to continue to Devport
          </DialogDescription>
        </DialogHeader>
        <Button>
          <FiGithub />
          Continue with Github
        </Button>
        <Button variant="outline">
          <FcGoogle />
          Continue with Google
        </Button>
      </DialogContent>
    </Dialog>
  );
}
