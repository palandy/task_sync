import BackgroundImage from "../_ui/backgroundImage";
import LoginForm from "../_ui/start/login-form";

export default function Login() {
  return (
    <main className="w-[375px] h-[812px] min-[1920px]:w-[1923px] flex flex-col items-center">
      <BackgroundImage />
      <LoginForm />
    </main>
  );
}
