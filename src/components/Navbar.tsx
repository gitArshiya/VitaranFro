import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Truck, User } from 'lucide-react';
import { AuthModal } from './auth/AuthModal';
import { LoginForm } from './auth/LoginForm';
import { SignupForm } from './auth/SignupForm';
import { useAuth } from '../context/AuthContext';

export function Navbar() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <nav className="bg-white shadow-md fixed w-full z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <Truck className="h-8 w-8 text-blue-600" />
                <span className="ml-2 text-xl font-bold text-blue-600">
                  Vitaran
                </span>
              </Link>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link
                to="/#features"
                className="text-gray-600 hover:text-blue-600"
              >
                Features
              </Link>
              <Link
                to="/#services"
                className="text-gray-600 hover:text-blue-600"
              >
                Services
              </Link>
              <Link to="/#about" className="text-gray-600 hover:text-blue-600">
                About
              </Link>
              <a
                href="https://effulgent-llama-e422f8.netlify.app/"
                class="text-gray-600 hover:text-blue-600"
              >
                Help and Support
              </a>

              {isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600">Welcome, {user?.name}</span>
                  <Link
                    to="/profile"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <User className="h-5 w-5" />
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setIsLoginOpen(true)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setIsSignupOpen(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <AuthModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        title="Sign in to your account"
      >
        <LoginForm onClose={() => setIsLoginOpen(false)} />
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <button
              onClick={() => {
                setIsLoginOpen(false);
                setIsSignupOpen(true);
              }}
              className="text-blue-600 hover:text-blue-500"
            >
              Sign up
            </button>
          </p>
        </div>
      </AuthModal>

      <AuthModal
        isOpen={isSignupOpen}
        onClose={() => setIsSignupOpen(false)}
        title="Create your account"
      >
        <SignupForm onClose={() => setIsSignupOpen(false)} />
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <button
              onClick={() => {
                setIsSignupOpen(false);
                setIsLoginOpen(true);
              }}
              className="text-blue-600 hover:text-blue-500"
            >
              Sign in
            </button>
          </p>
        </div>
      </AuthModal>
    </>
  );
}
