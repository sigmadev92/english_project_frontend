import { GithubIcon, MoonIcon, SunIcon } from "lucide-react";
import CustomButton from "../../ui/CustomButton";
import { themeActions } from "../../../redux_toolkit/reducers/themeReducer";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../redux_toolkit/store/hooks";
const Utilities = ({ githubLink }: { githubLink?: string }) => {
  const dispatch = useAppDispatch();
  const { theme } = useAppSelector((state) => state.theme);
  return (
    <div className="flex items-center gap-4">
      <a
        href={githubLink || "https://github.com/sigmadev92"}
        target="_blank"
        className="theme p-1 rounded-full shadow shadow-pink-600"
      >
        <GithubIcon size={14} />
      </a>
      <CustomButton
        variant="rounded-full"
        onClick={() => dispatch(themeActions.toggleTheme())}
        className="theme p-1 shadow shadow-blue-400"
      >
        {theme === "light" ? <MoonIcon size={14} /> : <SunIcon size={14} />}
      </CustomButton>
    </div>
  );
};

export default Utilities;
