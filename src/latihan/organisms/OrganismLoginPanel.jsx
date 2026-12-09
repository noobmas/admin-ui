import PropTypes from "prop-types";
import AtomButton from "../atoms/AtomButton";

const OrganismLoginPanel = ({ onRegister }) => {
  return (
    <section className="mx-auto w-full max-w-sm text-defaultBlack">
      <form className="space-y-3">
        <div>
          <label htmlFor="email" className="mb-1 block text-[10px]">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="hello@example.com"
            autoComplete="email"
            className="h-8 w-full rounded-md border border-gray-03 bg-transparent px-2 text-xs outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-[10px]">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="************"
            autoComplete="current-password"
            className="h-8 w-full rounded-md border border-gray-03 bg-transparent px-2 text-xs outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <label className="flex items-center gap-2 text-[10px] text-gray-01">
          <input type="checkbox" name="remember" className="accent-primary" />
          Keep me signed in
        </label>
        <AtomButton
          type="submit"
          variant="primary"
          className="w-full py-2 text-xs"
        >
          Login
        </AtomButton>
      </form>
      <div className="my-4 flex items-center gap-3 text-xs text-gray-03">
        <span className="h-px flex-1 bg-gray-05" />
        <span>or sign in with</span>
        <span className="h-px flex-1 bg-gray-05" />
      </div>
      <button
        type="button"
        className="flex w-full items-center justify-center gap-3 rounded-md bg-gray-06 py-3 text-sm text-gray-01 transition-colors hover:bg-gray-05"
      >
        <span
          className="bg-clip-text text-xl font-bold leading-none text-transparent"
          style={{
            backgroundImage:
              "conic-gradient(from 45deg, #4285F4 0deg 90deg, #34A853 90deg 180deg, #FBBC05 180deg 270deg, #EA4335 270deg 360deg)",
          }}
          aria-hidden="true"
        >
          G
        </span>
        Continue with Google
      </button>
      <div className="mt-4 text-center">
        <button
          type="button"
          className="text-sm font-bold text-primary"
          onClick={onRegister}
        >
          Create an account
        </button>
      </div>
    </section>
  );
};

OrganismLoginPanel.propTypes = {
  onRegister: PropTypes.func.isRequired,
};

export default OrganismLoginPanel;