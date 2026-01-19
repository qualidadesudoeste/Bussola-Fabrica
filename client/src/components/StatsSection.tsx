import { motion } from "framer-motion";
import { Users, Rocket, Award, TrendingUp } from "lucide-react";

export function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: "50+",
      label: "Colaboradores",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Rocket,
      value: "100+",
      label: "Projetos Entregues",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Award,
      value: "98%",
      label: "Satisfação dos Clientes",
      color: "from-green-500 to-green-600"
    },
    {
      icon: TrendingUp,
      value: "5+",
      label: "Anos de Experiência",
      color: "from-orange-500 to-orange-600"
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mb-16"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="relative group"
          >
            <div className="bg-white border-2 border-border rounded-2xl p-6 text-center hover:border-primary/30 hover:shadow-xl transition-all">
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${stat.color} mb-4 group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6 text-white" strokeWidth={2} />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
