'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Lock } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import type { MenuItemData } from '@/types';

interface FoodCardProps {
  item: MenuItemData;
  isLocked?: boolean;
}

const categoryEmoji: Record<string, string> = {
  'Snacks': '🥟',
  'Beverages': '☕',
  'Packaged': '🍪',
  'Fruits': '🍌',
  'South Indian': '🥘',
  'Rice': '🍚',
  'North Indian': '🫓',
  'Kerala': '🥙',
  'Combo': '🎁',
};

export default function FoodCard({ item, isLocked = false }: FoodCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const quantity = useCartStore((s) => s.getItemQuantity(item.id));

  const handleAdd = () => {
    addItem(item);
    if (navigator.vibrate) navigator.vibrate(50);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileTap={!isLocked ? { scale: 0.97 } : {}}
      className="glass-card overflow-hidden relative flex flex-col"
    >
      {isLocked && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-2xl">
          <div className="text-center px-3">
            <div className="w-10 h-10 rounded-full bg-[#F7F4EF] flex items-center justify-center mx-auto mb-2">
              <Lock size={18} className="text-[#5F7A55]" />
            </div>
            <p className="text-xs font-semibold text-[#5F7A55]">Priority Pass</p>
            <p className="text-[10px] text-[#8A8A8A] mt-0.5">Only for subscribers</p>
          </div>
        </div>
      )}

      {/* Food Image / Emoji */}
      <div className="h-28 bg-gradient-to-br from-[#F7F4EF] to-[#EDE7DF] flex items-center justify-center relative overflow-hidden">
        <span className="text-5xl">
          {categoryEmoji[item.category] || '🍽️'}
        </span>

        {item.isCombo ? (
          <div className="absolute top-2 left-2 section-badge-combo text-[10px] py-0.5">COMBO</div>
        ) : item.section === 'SNACK' ? (
          <div className="absolute top-2 left-2 section-badge-snack text-[10px] py-0.5">READY</div>
        ) : (
          <div className="absolute top-2 left-2 section-badge-cook text-[10px] py-0.5">COOK</div>
        )}

        {item.etaMinutes > 0 && (
          <div className="absolute top-2 right-2 bg-white/90 px-2 py-0.5 rounded-full text-[10px] text-[#2F6F73] font-medium shadow-sm">
            ~{item.etaMinutes}m
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-[#2D2D2D] leading-tight line-clamp-2 flex-1">
          {item.name}
        </h3>
        <p className="text-[10px] text-[#8A8A8A] mt-0.5">{item.category}</p>

        <div className="flex items-center justify-between mt-2">
          <span className="text-base font-extrabold text-[#5F7A55]">₹{item.price}</span>

          {!isLocked && (
            <AnimatePresence mode="wait">
              {quantity === 0 ? (
                <motion.button
                  key="add"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  whileTap={{ scale: 0.85 }}
                  onClick={handleAdd}
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #7C9A6D, #B7C9A8)',
                    boxShadow: '0 2px 8px rgba(124,154,109,0.30)',
                  }}
                >
                  <Plus size={16} className="text-[#2D2D2D]" />
                </motion.button>
              ) : (
                <motion.div
                  key="controls"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  layout
                  className="flex items-center gap-1.5 bg-[#F7F4EF] rounded-lg px-1.5 py-0.5 border border-[rgba(124,154,109,0.2)]"
                >
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => updateQuantity(item.id, quantity - 1)}
                    className="w-6 h-6 flex items-center justify-center text-[#7C9A6D]"
                  >
                    <Minus size={13} />
                  </motion.button>
                  <motion.span
                    key={quantity}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-sm font-bold text-[#7C9A6D] min-w-[16px] text-center"
                  >
                    {quantity}
                  </motion.span>
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => updateQuantity(item.id, quantity + 1)}
                    className="w-6 h-6 flex items-center justify-center text-[#7C9A6D]"
                  >
                    <Plus size={13} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </motion.div>
  );
}
