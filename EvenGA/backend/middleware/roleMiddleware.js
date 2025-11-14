export const admin = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin requis' });
  next();
};

export const organizer = (req, res, next) => {
  if (req.user.role !== 'organizer' || !req.user.isApproved) {
    return res.status(403).json({ message: 'Organisateur non approuvé' });
  }
  next();
};