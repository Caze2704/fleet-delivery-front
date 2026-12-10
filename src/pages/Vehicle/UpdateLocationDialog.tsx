import { useState, useEffect, useRef } from "react";
import axios from "axios";
import type { Vehicle } from "../../types/Vehicle";
import { api } from "../../service/api";
import './UpdateLocationDialog.css';

interface UpdateLocationDialogProps {
  vehicle: Vehicle;
  onClose: () => void;
  onSuccess: () => void;
}

export function UpdateLocationDialog({
  vehicle,
  onClose,
  onSuccess,
}: UpdateLocationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [latitude, setLatitude] = useState(String(vehicle.coordenate?.[0] ?? ""));
  const [longitude, setLongitude] = useState(String(vehicle.coordenate?.[1] ?? ""));
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (latitude === "" || longitude === "") {
      setError("Preencha latitude e longitude.");
      return;
    }

    setUpdating(true);

    try {
      await api.patch(`/vehicles/coordenate/${vehicle.id}`, {
        newCoordenate: [+latitude, +longitude],
      });

      onSuccess();
      onClose();
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const apiMessage =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Erro ao atualizar localização.";
        setError(apiMessage);
      } else {
        setError("Não foi possível completar a solicitação.");
      }
    } finally {
      setUpdating(false);
    }
  }

  return (
    <dialog ref={dialogRef} onClose={onClose} className="location-dialog">
      <form onSubmit={handleSubmit}>
        <h3>Atualizar localização — {vehicle.license_plate}</h3>

        <label>
          Latitude:
          <input
            type="number"
            step="any"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
          />
        </label>

        <label>
          Longitude:
          <input
            type="number"
            step="any"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
          />
        </label>

        {error && <p role="alert">{error}</p>}

        <div>
          <button type="button" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" disabled={updating}>
            {updating ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </form>
    </dialog>
  );
}