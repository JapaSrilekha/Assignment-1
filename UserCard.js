import React from "react";
import PropTypes from "prop-types";

function UserCard({ user }) {
    const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

    return (
        <div className="card shadow-sm h-100">
            <img src={avatarUrl} className="card-img-top p-3" alt={`${user.username} avatar`} />
            <div className="card-body">
                <h5 className="card-title">{user.name}</h5>
                <p className="card-text mb-1"><strong>Email:</strong> {user.email}</p>
                <p className="card-text mb-1"><strong>Phone:</strong> {user.phone}</p>
                <p className="card-text mb-1"><strong>Website:</strong> {user.website}</p>
                <p className="card-text mb-0"><strong>Company:</strong> {user.company.name}</p>
            </div>
            <div className="card-footer small text-muted">
                {user.address.street}, {user.address.city}
            </div>
        </div>
    );
}

UserCard.propTypes = {
    user: PropTypes.shape({
        username: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        email: PropTypes.string.isRequired,
        phone: PropTypes.string.isRequired,
        website: PropTypes.string.isRequired,
        company: PropTypes.shape({
            name: PropTypes.string.isRequired,
        }).isRequired,
        address: PropTypes.shape({
            street: PropTypes.string.isRequired,
            city: PropTypes.string.isRequired,
        }).isRequired,
    }).isRequired,
};

export default UserCard;