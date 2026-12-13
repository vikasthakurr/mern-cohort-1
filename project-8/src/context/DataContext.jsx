/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import {
  doctors as seedDoctors,
  appointments as seedAppointments,
} from "../data/seed.js";

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [doctors, setDoctors] = useLocalStorage(
    "medibook:doctors",
    seedDoctors,
  );
  const [appointments, setAppointments] = useLocalStorage(
    "medibook:appointments",
    seedAppointments,
  );
  function bookAppointment(newAppt) {
    const appt = {
      id: "a" + Date.now(),
      status: "pending",
      ...newAppt,
    };
    setAppointments([appt, ...appointments]);
  }
  function setStatus(id, status) {
    setAppointments(
      appointments.map((appt) => (appt.id === id ? { ...appt, status } : appt)),
    );
  }

  function getDoctorName(doctorId) {
    const doc = doctors.find((d) => d.id === doctorId);
    return doc ? doc.name : "unknown";
  }

  function resetData() {
    setDoctors(seedDoctors);
    setAppointments(seedAppointments);
  }

  const value = {
    doctors,
    appointments,
    bookAppointment,
    setStatus,
    getDoctorName,
    resetData,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);

  if (!context) throw new Error("useData must be used within a DataProvider");

  return context;
}
