import { Container } from "@/components/container";

export const Footer = () => {
  return (
    <footer className="w-full bg-black/50 backdrop-blur-xl border-t border-white/10 text-gray-400 py-6 mt-auto">
      <Container>
        <div className="text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} AI Mock Interview. All rights reserved. | Created by Vineet Gawali
          </p>
        </div>
      </Container>
    </footer>
  );
};
