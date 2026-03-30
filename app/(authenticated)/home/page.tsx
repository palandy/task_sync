import { getAuth } from "../../_auth/cookie";
import Profile from "../../_ui/home/profile";
import Statistics from "../../_ui/home/statistics";
import TodayTasks from "../../_ui/home/today";
import Notification from "../../_ui/home/notification";

export default async function Home() {
  const { user } = await getAuth();
  if (user) {
    return (
      <div className="absolute top-0 w-[375px] min-[1920px]:w-[1920px] px-[22px] min-[1920px]:px-[54px]">
        <div className="flex flex-col min-[1920px]:flex-row">
          <div className="flex flex-col">
            <Profile user={user} />
            <Statistics user={user} />
          </div>
          <div className="min-[1920px]:absolute min-[1920px]:ml-[733px]">
            <TodayTasks user={user} />
          </div>
        </div>
        <Notification user={user} />
      </div>
    );
  }
}