import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { Filter } from 'lucide-react';
import { ALL_ITEMS } from '../services/api';
import HeroVisualizer from '../components/HeroVisualizer';
import './Inventory.css';

const Inventory = () => {
    const { user, loading, equipItem, consumeItem } = useUser();
    const [filterType, setFilterType] = useState('all');
    const [itemToConsume, setItemToConsume] = useState(null);

    if (loading || !user) return <div className="page-container"><h2>Loading Inventory...</h2></div>;

    const handleItemClick = (item) => {
        if (item.type === 'boost') {
            setItemToConsume(item);
        } else if (['avatar', 'weapon', 'armor'].includes(item.type)) {
            const isEquipped = user.equipped[item.type] === item.id;
            equipItem(item.type, isEquipped ? null : item.id);
        }
    };

    const handleConfirmConsume = () => {
        if (itemToConsume) {
            consumeItem(itemToConsume.id);
            setItemToConsume(null);
        }
    };

    const filteredInventory = user.inventory
        .map(id => ALL_ITEMS[id])
        .filter(item => item && (filterType === 'all' || item.type === filterType));

    const equippedAvatar = user.equipped.avatar ? ALL_ITEMS[user.equipped.avatar] : null;
    const equippedWeapon = user.equipped.weapon ? ALL_ITEMS[user.equipped.weapon] : null;
    const equippedArmor = user.equipped.armor ? ALL_ITEMS[user.equipped.armor] : null;

    return (
        <div className="page-container inventory-page">
            <header className="inventory-header">
                <h1>Hero Inventory</h1>
                <p>Manage your character and equip your epic gear.</p>
            </header>

            <div className="inventory-split-layout">
                {/* Left Column: Character Visualizer */}
                <div className="character-column">
                    <div className="character-stage">
                        <div className="character-glow"></div>
                        <div className="character-model">
                            <HeroVisualizer
                                equippedAvatar={equippedAvatar}
                                equippedWeapon={equippedWeapon}
                                equippedArmor={equippedArmor}
                            />
                        </div>
                        <div className="equipped-labels">
                            <div className="eq-label"><span>Avatar:</span> {equippedAvatar ? equippedAvatar.title : 'Default'}</div>
                            <div className="eq-label"><span>Weapon:</span> {equippedWeapon ? equippedWeapon.title : 'None'}</div>
                            <div className="eq-label"><span>Armor:</span> {equippedArmor ? equippedArmor.title : 'None'}</div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Inventory Grid */}
                <div className="inventory-collection-column">
                    <div className="inventory-controls">
                        <div className="filter-group">
                            <Filter size={18} className="filter-icon" />
                            <button className={filterType === 'all' ? 'active' : ''} onClick={() => setFilterType('all')}>All</button>
                            <button className={filterType === 'avatar' ? 'active' : ''} onClick={() => setFilterType('avatar')}>Avatars</button>
                            <button className={filterType === 'weapon' ? 'active' : ''} onClick={() => setFilterType('weapon')}>Weapons</button>
                            <button className={filterType === 'armor' ? 'active' : ''} onClick={() => setFilterType('armor')}>Armor</button>
                            <button className={filterType === 'boost' ? 'active' : ''} onClick={() => setFilterType('boost')}>Boosts</button>
                        </div>
                    </div>

                    <div className="inventory-grid">
                        {filteredInventory.map(item => {
                            const isEquipped = ['avatar', 'weapon', 'armor'].includes(item.type) && user.equipped[item.type] === item.id;

                            return (
                                <div
                                    key={item.id}
                                    className={`inventory-item-card ${isEquipped ? 'equipped' : ''} type-${item.type}`}
                                    onClick={() => handleItemClick(item)}
                                >
                                    {isEquipped && <div className="equipped-badge">E</div>}
                                    <div className="item-icon-large">{item.icon}</div>
                                    <div className="item-tooltip">
                                        <h4>{item.title}</h4>
                                        <span className="tooltip-type">{item.type.toUpperCase()}</span>
                                        <p>{item.description}</p>
                                        <span className="tooltip-action">
                                            {item.type === 'boost' ? 'Click to Consume' : isEquipped ? 'Click to Unequip' : 'Click to Equip'}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                        {filteredInventory.length === 0 && (
                            <div className="empty-state">No {filterType !== 'all' ? filterType + 's' : 'items'} found.</div>
                        )}
                    </div>
                </div>
            </div>

            {/* Consume Modal */}
            {itemToConsume && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-icon">{itemToConsume.icon}</div>
                        <h2>Activate {itemToConsume.title}?</h2>
                        <p>{itemToConsume.description}</p>
                        <div className="modal-actions">
                            <button className="cancel-btn" onClick={() => setItemToConsume(null)}>Cancel</button>
                            <button className="confirm-btn primary" onClick={handleConfirmConsume}>Activate</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Inventory;
