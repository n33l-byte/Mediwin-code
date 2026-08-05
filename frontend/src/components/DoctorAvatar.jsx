const DoctorAvatar = ({ doctor, initialsClass = "text-5xl" }) => {
    if (doctor.photo) {
        return (
            <img
                src={doctor.photo}
                alt={doctor.photoAlt || doctor.name}
                loading="lazy"
                className="w-full h-full object-cover"
            />
        );
    }
    return (
        <div
            role="img"
            aria-label={doctor.name}
            className="w-full h-full bg-gradient-to-br from-teal-800 to-[#042F2E] flex items-center justify-center"
        >
            <span className={`font-display font-black tracking-tight text-teal-100/90 ${initialsClass}`} aria-hidden="true">
                {doctor.initials}
            </span>
        </div>
    );
};

export default DoctorAvatar;
