import BackgroundImage from "../_ui/backgroundImage";
import RegistrationForm from "../_ui/start/registration-form";

export default function Registration() {
  return (
    <main className="w-[375px] h-[812px] min-[1920px]:w-[1923px] flex flex-col items-center">
        <BackgroundImage />
        <RegistrationForm />
    </main>
  );
}
