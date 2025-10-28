"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import AnimatedBackground from "./components/AnimatedBackground";

export default function Portfolio() {
  const [profil, setProfil] = useState<any>(null);
  const [projets, setProjets] = useState<any[]>([]);
  const [competences, setCompetences] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);

  const API_URL = `${process.env.NEXT_PUBLIC_STRAPI_URL}/api`;

  async function getProfil() {
    try {
      const res = await axios.get(`${API_URL}/profil?populate=*`);
      setProfil(res.data.data);
    } catch (error) {
      console.error("Erreur fetch profil:", error);
    }
  }

  async function getProjets() {
    try {
      const res = await axios.get(`${API_URL}/projets?populate=*`);
      setProjets(res.data.data || []);
    } catch (error) {
      console.error("Erreur fetch projets:", error);
    }
  }

  async function getCompetences() {
    try {
      const res = await axios.get(`${API_URL}/competences`);
      setCompetences(res.data.data || []);
    } catch (error) {
      console.error("Erreur fetch compétences:", error);
    }
  }

  async function getClients() {
    try {
      const res = await axios.get(`${API_URL}/clients`);
      setClients(res.data.data || []);
    } catch (error) {
      console.error("Erreur fetch clients:", error);
    }
  }

  useEffect(() => {
    getProfil();
    getProjets();
    getCompetences();
    getClients();
  }, []);

  return (
    <>
      <AnimatedBackground />
      <main className="min-h-screen text-gray-100 font-sans relative">
        <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center py-16 border-b border-gray-800 px-4 text-center"
      >
        {profil ? (
          <>
            {profil.photo?.url && (
              <motion.img
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${profil.photo.url}`}
                alt={profil.photo.alternativeText || profil.nom}
                className="w-40 h-40 rounded-full object-cover border-4 border-blue-600 shadow-lg"
              />
            )}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 text-4xl font-bold text-blue-400"
            >
              {profil.nom}
            </motion.h1>
            {profil.bio && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="max-w-2xl text-gray-300 mt-4 whitespace-pre-line"
              >
                {profil.bio}
              </motion.p>
            )}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-4 space-x-4"
            >
              {profil.email && (
                <a
                  href={`mailto:${profil.email}`}
                  className="text-blue-400 hover:underline"
                >
                  {profil.email}
                </a>
              )}
              {profil.numero && (
                <a
                  href={`tel:${profil.numero}`}
                  className="text-blue-400 hover:underline"
                >
                  · {profil.numero}
                </a>
              )}
              {profil.adresse && (
                <span className="text-gray-400">
                  · {profil.adresse}
                </span>
              )}
            </motion.div>
          </>
        ) : (
          <p className="text-gray-500">Chargement du profil...</p>
        )}
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 max-w-6xl mx-auto border-b border-gray-800"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-blue-400 mb-8 text-center"
        >
          Projets
        </motion.h2>
        {projets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projets.map((projet, index) => (
              <motion.div
                key={projet.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-gray-800 rounded-xl overflow-hidden shadow hover:shadow-blue-600/20 transition"
              >
                {projet.image && projet.image.length > 0 && projet.image[0]?.url && (
                  <img
                    src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${projet.image[0].url}`}
                    alt={projet.titre}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-blue-300">{projet.titre}</h3>
                  {projet.description && (
                    <p className="mt-2 text-gray-400">{projet.description}</p>
                  )}
                  {projet.lien_demo && (
                    <a
                      href={projet.lien_demo}
                      target="_blank"
                      className="inline-block mt-4 text-sm text-blue-400 hover:underline"
                    >
                       Voir la démo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center">Aucun projet disponible</p>
        )}
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 max-w-5xl mx-auto border-b border-gray-800"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-blue-400 mb-8 text-center"
        >
          Compétences
        </motion.h2>
        {competences.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {competences.map((comp, index) => (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 2 }}
                className="bg-gray-800 p-6 rounded-xl shadow hover:shadow-blue-600/20 transition"
              >
                <h3 className="text-lg font-semibold text-blue-300">{comp.nom}</h3>
                {comp.niveau && <p className="text-gray-400 mt-1">Niveau : {comp.niveau}</p>}
                {comp.categorie && <p className="text-gray-500 text-sm">{comp.categorie}</p>}
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center">Aucune compétence disponible</p>
        )}
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-16 px-8 max-w-5xl mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-blue-400 mb-8 text-center"
        >
          Clients
        </motion.h2>
        {clients.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(96, 165, 250, 0.3)" }}
                className="bg-gray-800 p-6 rounded-xl shadow hover:shadow-blue-600/20 transition"
              >
                <h3 className="text-lg font-semibold text-blue-300">{client.nom}</h3>
                {client.domaine && <p className="text-gray-400 mt-1">{client.domaine}</p>}
                {client.adresse && <p className="text-gray-500 text-sm">{client.adresse}</p>}
                {client.site_web && (
                  <a
                    href={client.site_web}
                    target="_blank"
                    className="text-blue-400 hover:underline mt-2 inline-block"
                  >
                    Voir le site
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center">Aucun client disponible</p>
        )}
      </motion.section>
      </main>
    </>
  );
}
