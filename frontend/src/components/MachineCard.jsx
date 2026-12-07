import { Link } from 'react-router-dom';
import { Calendar, IndianRupee, MapPin, Settings, Fuel } from 'lucide-react';

const FALLBACK_IMAGE =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="#ecfdf5"/><text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#15803d" font-family="sans-serif" font-size="24" font-weight="bold">AgriRental Machinery</text></svg>'
    );

const MachineCard = ({ machine }) => {
    const getStatusBadge = (status) => {
        const badges = {
            available: 'badge-success',
            rented: 'badge-warning',
            maintenance: 'badge-danger'
        };
        return badges[status] || 'badge-info';
    };

    const specs = machine.specifications || {};

    return (
        <div className="card card-hover flex flex-col">
            <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                    src={machine.imageUrl || FALLBACK_IMAGE}
                    alt={machine.name}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-3 right-3">
                    <span className={`badge ${getStatusBadge(machine.status)}`}>
                        {machine.status}
                    </span>
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{machine.name}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{machine.description}</p>

                <div className="space-y-2 mb-4 text-sm text-gray-600 flex-1">
                    <div className="flex items-center flex-wrap gap-2">
                        <span className="inline-flex items-center">
                            <Calendar className="h-4 w-4 mr-1.5" />
                            <span className="badge badge-info">{machine.type}</span>
                        </span>
                        {specs.condition && (
                            <span className="badge bg-gray-100 text-gray-700">{specs.condition}</span>
                        )}
                    </div>
                    {(specs.brand || specs.model || specs.year) && (
                        <div className="flex items-center">
                            <Settings className="h-4 w-4 mr-2 shrink-0 text-gray-400" />
                            <span className="truncate">
                                {[specs.brand, specs.model, specs.year].filter(Boolean).join(' · ')}
                            </span>
                        </div>
                    )}
                    {(specs.horsepower || specs.fuelType) && (
                        <div className="flex items-center">
                            <Fuel className="h-4 w-4 mr-2 shrink-0 text-gray-400" />
                            <span>
                                {[specs.horsepower && specs.horsepower !== 'N/A' ? specs.horsepower : null, specs.fuelType]
                                    .filter(Boolean)
                                    .join(' · ')}
                            </span>
                        </div>
                    )}
                    {machine.location && (
                        <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2 shrink-0 text-gray-400" />
                            <span>{machine.location}</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center text-primary-600 font-bold text-lg">
                        <IndianRupee className="h-5 w-5" />
                        <span>{machine.pricePerDay}</span>
                        <span className="text-sm text-gray-500 ml-1">/day</span>
                    </div>
                    <Link
                        to={`/machines/${machine._id}`}
                        className="btn btn-primary text-sm"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default MachineCard;
