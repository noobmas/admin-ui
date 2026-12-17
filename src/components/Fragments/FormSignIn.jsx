import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { useState } from "react";

function FormSignIn({ onSubmit, isLoading = false, errorMessage = "" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (import.meta.env.DEV) {
      console.log(email + password);
    }
    onSubmit(email, password);
  };

  const handleEmailChange = (event) => {
    const value = event.target.value;
    setEmail(value);

    if (import.meta.env.DEV) {
      console.log("Email:", value);
    }
  };

  const handlePasswordChange = (event) => {
    const value = event.target.value;
    setPassword(value);

    if (import.meta.env.DEV) {
      console.log("Password:", value);
    }
  };

  return (
    <>
      {/* form start */}
      <div className="mt-16">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="email" className="mb-2 block text-sm">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="hello@example.com"
              name="email"
              autoComplete="email"
              value={email}
              onChange={handleEmailChange}
              className="w-full rounded-md border border-gray-03 py-3 pl-4 text-sm text-gray-01 focus:border-black focus:outline-none focus:ring-0"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="mb-2 block text-sm">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="123456"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={handlePasswordChange}
              className="w-full rounded-md border border-gray-03 py-3 pl-4 text-sm text-gray-01 focus:border-black focus:outline-none focus:ring-0"
              required
            />
          </div>
          <div className="mb-5">
            <label htmlFor="status" className="flex items-center gap-2 text-sm">
              <input id="status" type="checkbox" name="status" className="accent-primary" />
              Keep me signed in
            </label>
          </div>
          {errorMessage && (
            <p className="mb-4 text-sm text-red-600" role="alert">
              {errorMessage}
            </p>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-md bg-primary px-8 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
      {/* form end */}

      {/* divider start */}
      <div className="my-8 flex items-center justify-center gap-3 text-xs text-gray-03">
        <div className="border-t border-gray-05 flex-1"></div>
        <span className="bg-special-mainBg px-2">or sign in with</span>
        <div className="border-t border-gray-05 flex-1"></div>
      </div>
      {/* divider end */}

      {/* sign in with google start */}
      <div className="mb-8">
        <button
          type="button"
          className="w-full rounded-md bg-gray-06 px-8 py-3 text-gray-01"
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="-0.5 0 48 48">
              <path d="M9.82727273,24 C9.82727273,22.4757333 10.0804318,21.0144 10.5322727,19.6437333 L2.62345455,13.6042667 C1.08206818,16.7338667 0.213636364,20.2602667 0.213636364,24 C0.213636364,27.7365333 1.081,31.2608 2.62025,34.3882667 L10.5247955,28.3370667 C10.0772273,26.9728 9.82727273,25.5168 9.82727273,24" fill="#FBBC05" />
              <path d="M23.7136364,10.1333333 C27.025,10.1333333 30.0159091,11.3066667 32.3659091,13.2266667 L39.2022727,6.4 C35.0363636,2.77333333 29.6954545,0.533333333 23.7136364,0.533333333 C14.4268636,0.533333333 6.44540909,5.84426667 2.62345455,13.6042667 L10.5322727,19.6437333 C12.3545909,14.112 17.5491591,10.1333333 23.7136364,10.1333333" fill="#EB4335" />
              <path d="M23.7136364,37.8666667 C17.5491591,37.8666667 12.3545909,33.888 10.5322727,28.3562667 L2.62345455,34.3946667 C6.44540909,42.1557333 14.4268636,47.4666667 23.7136364,47.4666667 C29.4455,47.4666667 34.9177955,45.4314667 39.0249545,41.6181333 L31.5177727,35.8144 C29.3995682,37.1488 26.7323182,37.8666667 23.7136364,37.8666667" fill="#34A853" />
              <path d="M46.1454545,24 C46.1454545,22.6133333 45.9318182,21.12 45.6113636,19.7333333 L23.7136364,19.7333333 L23.7136364,28.8 L36.3181818,28.8 C35.6879545,31.8912 33.9724545,34.2677333 31.5177727,35.8144 L39.0249545,41.6181333 C43.3393409,37.6138667 46.1454545,31.6490667 46.1454545,24" fill="#4285F4" />
            </svg>
            Continue with Google
          </span>
        </button>
      </div>
      {/* sign in with google end */}

      {/* link start */}
      <div className="flex justify-center">
        <Link to="/register" className="text-primary text-sm font-bold">
          Create an account
        </Link>
      </div>
      {/* link end */}
    </>
  );
}

FormSignIn.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
  errorMessage: PropTypes.string,
};

export default FormSignIn;