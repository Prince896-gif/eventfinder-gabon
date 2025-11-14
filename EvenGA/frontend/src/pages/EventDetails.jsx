import { useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api.js';
import toast from 'react-hot-toast';
import QRCode from 'qrcode.react';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [method, setMethod] = useState('');
  const [ticket, setTicket] = useState(null);

  const reserve = async () => {
    const res = await api.post('/tickets', { eventId: id, paymentMethod: method });
    setTicket(res.data.ticket);
    toast.success('Réservation en attente');
  };

  return (
    <div className="p-6">
      {ticket?.status === 'validated' && (
        <div className="text-center">
          <QRCode value={ticket.qrCode} size={200} />
          <p className="text-green-600">Billet validé !</p>
        </div>
      )}
      {/* ... */}
    </div>
  );
};