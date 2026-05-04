import Swal from "sweetalert2";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const useAuthAction = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const requireAuth = (action, actionLabel = "continue") => {
    if (currentUser) {
      action();
      return true;
    }

    Swal.fire({
      title: "Login required",
      text: `Please login or create an account to ${actionLabel}.`,
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "Login / Signup",
      cancelButtonText: "Keep browsing",
      confirmButtonColor: "#1A73E8",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/login", { state: { from: location.pathname } });
      }
    });

    return false;
  };

  return { requireAuth, isAuthenticated: Boolean(currentUser) };
};

export default useAuthAction;
