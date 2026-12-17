import { useNavigate } from "react-router";
import { motion } from "motion/react";
import logo from "../../imports/logo.png";

export default function Login() {
  const navigate = useNavigate();

  const enterDemo = () => {
    sessionStorage.setItem("creperia-demo", "true");
    navigate("/vendas", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md px-8"
      >
        <div className="bg-white rounded-2xl shadow-xl p-12">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="text-center mb-12"
          >
            <img
              src={logo}
              alt="Creperia Mix Sabores"
              className="w-48 h-auto mx-auto mb-4"
            />
            <p className="text-gray-500">Sistema de Gestão</p>
          </motion.div>

          <p className="mb-6 rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
            Ambiente demonstrativo: dados simulados, sem autenticação real ou persistência no servidor.
            Não utilize informações reais de clientes.
          </p>
          <motion.button
            type="button"
            onClick={enterDemo}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-orange-600 to-orange-700 text-white py-3 rounded-lg hover:shadow-lg transition-all"
          >
            Entrar na demonstração
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
