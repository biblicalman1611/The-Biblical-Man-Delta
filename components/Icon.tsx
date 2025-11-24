import React from 'react';
import { 
  BookOpen, 
  Shield, 
  Users, 
  MessageSquare, 
  User, 
  CheckCircle, 
  Lock, 
  Flame,
  Award,
  ChevronRight,
  Menu,
  X,
  Send
} from 'lucide-react';

interface IconProps {
  name: 'book' | 'shield' | 'users' | 'chat' | 'user' | 'check' | 'lock' | 'flame' | 'award' | 'chevron' | 'menu' | 'close' | 'send';
  size?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 24, className = '' }) => {
  const icons = {
    book: BookOpen,
    shield: Shield,
    users: Users,
    chat: MessageSquare,
    user: User,
    check: CheckCircle,
    lock: Lock,
    flame: Flame,
    award: Award,
    chevron: ChevronRight,
    menu: Menu,
    close: X,
    send: Send
  };

  const IconComponent = icons[name];
  return <IconComponent size={size} className={className} />;
};
