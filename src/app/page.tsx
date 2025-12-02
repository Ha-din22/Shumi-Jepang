'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Headphones, Users, Calendar, Trophy, Menu, X, Brain } from 'lucide-react';

// Import komponen materi
import KosakataHobi from '@/components/KosakataHobi';
import PolaKalimatDasar from '@/components/PolaKalimatDasar';
import PolaFrekuensi from '@/components/PolaFrekuensi';
import PolaPercakapan from '@/components/PolaPercakapan';
import RingkasanMateri from '@/components/RingkasanMateri';
import KuisInteraktif from '@/components/KuisInteraktif';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                Belajar Bahasa Jepang
              </h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              {[
                { id: 'kosakata', label: 'Kosakata', icon: BookOpen },
                { id: 'pola-dasar', label: 'Pola Dasar', icon: Headphones },
                { id: 'frekuensi', label: 'Frekuensi', icon: Calendar },
                { id: 'percakapan', label: 'Percakapan', icon: Users },
                { id: 'kuis', label: 'Kuis', icon: Brain },
                { id: 'ringkasan', label: 'Ringkasan', icon: Trophy }
              ].map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const element = document.getElementById(item.id);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <item.icon className="h-4 w-4 mr-1" />
                  <span className="hidden lg:inline">{item.label}</span>
                </Button>
              ))}
            </nav>
            
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b">
          <nav className="px-4 py-2 space-y-1">
            {[
              { id: 'kosakata', label: 'Kosakata Hobi', icon: BookOpen },
              { id: 'pola-dasar', label: 'Pola Kalimat Dasar', icon: Headphones },
              { id: 'frekuensi', label: 'Frekuensi Kegiatan', icon: Calendar },
              { id: 'percakapan', label: 'Pola Percakapan', icon: Users },
              { id: 'kuis', label: 'Kuis Interaktif', icon: Brain },
              { id: 'ringkasan', label: 'Ringkasan', icon: Trophy }
            ].map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                className="w-full justify-start"
                onClick={() => {
                  const element = document.getElementById(item.id);
                  element?.scrollIntoView({ behavior: 'smooth' });
                  setMobileMenuOpen(false);
                }}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.label}
              </Button>
            ))}
          </nav>
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Hobi dan Frekuensi Kegiatan
          </h2>
          <p className="text-lg sm:text-xl opacity-90">
            Pelajari kosakata dan pola kalimat untuk membicarakan hobi dalam bahasa Jepang
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-12">
          {/* Kosakata Hobi */}
          <section id="kosakata" className="scroll-mt-20">
            <KosakataHobi />
          </section>

          {/* Pola Kalimat Dasar */}
          <section id="pola-dasar" className="scroll-mt-20">
            <PolaKalimatDasar />
          </section>

          {/* Pola Frekuensi */}
          <section id="frekuensi" className="scroll-mt-20">
            <PolaFrekuensi />
          </section>

          {/* Pola Percakapan */}
          <section id="percakapan" className="scroll-mt-20">
            <PolaPercakapan />
          </section>

          {/* Kuis Interaktif */}
          <section id="kuis" className="scroll-mt-20">
            <KuisInteraktif />
          </section>

          {/* Ringkasan */}
          <section id="ringkasan" className="scroll-mt-20">
            <RingkasanMateri />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm opacity-75">
            © 2024 Belajar Bahasa Jepang - Hobi dan Frekuensi Kegiatan
          </p>
        </div>
      </footer>
    </div>
  );
}