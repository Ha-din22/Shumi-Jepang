'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, User, Volume2 } from 'lucide-react';

const polaKalimatData = [
  {
    id: 'pola1',
    judul: 'Pola 1: Menanyakan Hobi',
    pola: 'Shumi wa nan desu ka?',
    hiragana: 'しゅみは なんですか？',
    romaji: 'Shumi wa nan desu ka?',
    arti: 'Apa hobimu?',
    penjelasan: 'Digunakan untuk menanyakan hobi seseorang secara langsung.',
    contoh: [
      {
        jepang: 'しゅみは なんですか？',
        romaji: 'Shumi wa nan desu ka?',
        indonesia: 'Apa hobimu?'
      }
    ]
  },
  {
    id: 'pola2',
    judul: 'Pola 2: Menyatakan Hobi Sendiri',
    pola: '[watashi/boku] no shumi wa [hobi] desu.',
    hiragana: '[わたし/ぼく] の しゅみは [hobi] です。',
    romaji: '[Watashi/boku] no shumi wa [hobi] desu.',
    arti: 'Hobi saya adalah [hobi].',
    penjelasan: 'Digunakan untuk memperkenalkan atau menyatakan hobi diri sendiri. Kata ganti "わたし" (watashi) atau "ぼく" (boku) dapat digunakan sesuai gender dan situasi.',
    contoh: [
      {
        jepang: 'わたしの しゅみは どくしょ です。',
        romaji: 'Watashi no shumi wa dokusho desu.',
        indonesia: 'Hobi saya adalah membaca.'
      },
      {
        jepang: 'ぼくの しゅみは すぽーつ です。',
        romaji: 'Boku no shumi wa supootsu desu.',
        indonesia: 'Hobi saya adalah olahraga.'
      }
    ]
  },
  {
    id: 'pola3',
    judul: 'Pola 3: Menyatakan Aktivitas Hobi dengan Kata Kerja',
    pola: '[aktivitas] o shimasu.',
    hiragana: '[aktivitas] を します。',
    romaji: '[Aktivitas] o shimasu.',
    arti: 'Saya melakukan [aktivitas].',
    penjelasan: 'Digunakan untuk menyatakan bahwa Anda melakukan suatu aktivitas hobi.',
    contoh: [
      {
        jepang: 'まんがを よみます。',
        romaji: 'Manga o yomimasu.',
        indonesia: 'Saya membaca komik.'
      },
      {
        jepang: 'すぽーつを します。',
        romaji: 'Supootsu o shimasu.',
        indonesia: 'Saya berolahraga.'
      }
    ]
  }
];

export default function PolaKalimatDasar() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Pola Kalimat Dasar
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Pelajari pola kalimat dasar untuk menanyakan dan menyatakan hobi dalam bahasa Jepang
        </p>
      </div>

      <div className="grid gap-8">
        {polaKalimatData.map((pola) => (
          <Card key={pola.id} className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <CardTitle className="flex items-center gap-2 text-xl">
                <MessageCircle className="h-6 w-6 text-blue-600" />
                {pola.judul}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Pola Utama */}
              <div className="bg-white border-2 border-blue-200 rounded-lg p-6">
                <div className="text-center space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold text-gray-800">Pola Kalimat:</h4>
                    <div className="bg-blue-50 px-4 py-3 rounded-lg">
                      <p className="text-xl font-bold text-blue-800 font-mono">
                        {pola.pola}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="font-semibold text-gray-700 mb-1">Hiragana:</p>
                      <p className="font-mono text-gray-800">{pola.hiragana}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="font-semibold text-gray-700 mb-1">Romaji:</p>
                      <p className="font-mono text-gray-800 italic">{pola.romaji}</p>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 px-4 py-2 rounded-lg">
                    <p className="text-green-800 font-medium">{pola.arti}</p>
                  </div>
                </div>
              </div>

              {/* Penjelasan */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Badge variant="secondary" className="bg-yellow-200 text-yellow-800 mt-1">
                    Penjelasan
                  </Badge>
                  <p className="text-gray-700 leading-relaxed">{pola.penjelasan}</p>
                </div>
              </div>

              {/* Contoh Kalimat */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Contoh Kalimat:
                </h4>
                <div className="grid gap-4">
                  {pola.contoh.map((contoh, index) => (
                    <Card key={index} className="bg-gray-50 border-gray-200">
                      <CardContent className="p-4 space-y-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              Bahasa Jepang
                            </Badge>
                            <p className="font-mono text-lg text-gray-800">
                              {contoh.jepang}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              Romaji
                            </Badge>
                            <p className="font-mono text-sm text-gray-600 italic">
                              {contoh.romaji}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              Arti
                            </Badge>
                            <p className="text-sm text-gray-700">
                              {contoh.indonesia}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tips Tambahan */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="pt-6">
          <div className="text-center space-y-3">
            <Badge variant="secondary" className="bg-purple-200 text-purple-800">
              💡 Tips Penting
            </Badge>
            <div className="text-sm text-gray-700 space-y-2">
              <p>
                <strong>Watashi (わたし)</strong> digunakan oleh semua orang (formal dan informal)
              </p>
              <p>
                <strong>Boku (ぼく)</strong> biasanya digunakan oleh pria (informal)
              </p>
              <p>
                Partikel <strong>wa (は)</strong> menandai topik kalimat
              </p>
              <p>
                Partikel <strong>no (の)</strong> menunjukkan kepemilikan
              </p>
              <p>
                Partikel <strong>o (を)</strong> menandai objek langsung
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}