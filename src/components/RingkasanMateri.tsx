'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, BookOpen, Calendar, MessageCircle, CheckCircle, Target } from 'lucide-react';

const ringkasanData = [
  {
    judul: 'Kosakata Hobi',
    icon: BookOpen,
    deskripsi: 'Mempelajari kata benda dan kata kerja untuk berbagai aktivitas hobi.',
    detail: [
      'Tabel 1: Kata benda hobi (olahraga, membaca, belanja, dll)',
      'Tabel 2: Kata kerja aktivitas hobi (menyanyi, memancing, memasak, dll)',
      'Tabel 3: Kosakata pendukung (kue, roti, memotret, dll)'
    ],
    warna: 'blue'
  },
  {
    judul: 'Pola Dasar',
    icon: MessageCircle,
    deskripsi: 'Cara menanyakan dan menyatakan hobi.',
    detail: [
      'Shumi wa nan desu ka? - Apa hobimu?',
      '[Watashi] no shumi wa ... desu - Hobi saya adalah...',
      '[Aktivitas] o shimasu - Saya melakukan [aktivitas]'
    ],
    warna: 'green'
  },
  {
    judul: 'Frekuensi',
    icon: Calendar,
    deskripsi: 'Cara menyatakan seberapa sering melakukan hobi.',
    detail: [
      'Menggunakan かい (kai) untuk hitungan/frekuensi',
      'Menggunakan まい (mai) untuk "setiap"',
      'Pola: [waktu] ni [frekuensi] [kegiatan] o shimasu',
      'Satuan waktu: hari, minggu, bulan, tahun'
    ],
    warna: 'purple'
  },
  {
    judul: 'Percakapan Praktis',
    icon: Target,
    deskripsi: 'Pola untuk mengajak, menanyakan waktu, dan menanggapi usulan.',
    detail: [
      '~masen ka? - ajakan sopan ("mau...?")',
      'Itsuga ii desu ka? - Kapan baiknya?',
      '[Waktu] wa dou desu ka? - Bagaimana dengan [waktu]?',
      'Menanggapi usulan (setuju/menolak halus)'
    ],
    warna: 'orange'
  }
];

const poinPenting = [
  {
    judul: 'Partikel Penting',
    konten: [
      'は (wa) - menandai topik kalimat',
      'の (no) - menunjukkan kepemilikan',
      'を (o) - menandai objek langsung',
      'に (ni) - menunjukkan "dalam" atau "per" waktu'
    ]
  },
  {
    judul: 'Kata Ganti',
    konten: [
      'わたし (watashi) - saya (umum/formal)',
      'ぼく (boku) - saya (pria/informal)',
      'さん (san) - gelar hormat untuk nama orang'
    ]
  },
  {
    judul: 'Bentuk Kalimat',
    konten: [
      '~desu ka? - pertanyaan sopan',
      '~masu - bentuk sopan kata kerja',
      '~masen ka? - ajakan sopan',
      '~shimashou - ayo lakukan'
    ]
  }
];

export default function RingkasanMateri() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Ringkasan Materi
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Ringkasan lengkap materi hobi dan frekuensi kegiatan dalam bahasa Jepang
        </p>
      </div>

      {/* Kartu Ringkasan Utama */}
      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl">
            <Trophy className="h-8 w-8 text-yellow-600" />
            🎯 Target Pembelajaran
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-4">
            <p className="text-lg text-gray-700">
              Setelah mempelajari materi ini, Anda diharapkan dapat:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white p-4 rounded-lg border border-yellow-200">
                <CheckCircle className="h-5 w-5 text-green-600 mb-2" />
                <p className="font-medium text-gray-800">Menyebutkan berbagai hobi dalam bahasa Jepang</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-yellow-200">
                <CheckCircle className="h-5 w-5 text-green-600 mb-2" />
                <p className="font-medium text-gray-800">Menanyakan hobi orang lain</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-yellow-200">
                <CheckCircle className="h-5 w-5 text-green-600 mb-2" />
                <p className="font-medium text-gray-800">Menyatakan frekuensi kegiatan</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-yellow-200">
                <CheckCircle className="h-5 w-5 text-green-600 mb-2" />
                <p className="font-medium text-gray-800">Mengajak orang beraktivitas bersama</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 4 Bagian Utama */}
      <div className="grid md:grid-cols-2 gap-6">
        {ringkasanData.map((item, index) => {
          const Icon = item.icon;
          const colorClasses = {
            blue: 'bg-blue-50 border-blue-200',
            green: 'bg-green-50 border-green-200',
            purple: 'bg-purple-50 border-purple-200',
            orange: 'bg-orange-50 border-orange-200'
          };
          
          const badgeColorClasses = {
            blue: 'bg-blue-200 text-blue-800',
            green: 'bg-green-200 text-green-800',
            purple: 'bg-purple-200 text-purple-800',
            orange: 'bg-orange-200 text-orange-800'
          };

          return (
            <Card key={index} className={`${colorClasses[item.warna]} border-2`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="h-6 w-6" />
                  {item.judul}
                </CardTitle>
                <CardDescription>{item.deskripsi}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {item.detail.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-start gap-2">
                      <Badge variant="secondary" className={`text-xs ${badgeColorClasses[item.warna]} mt-0.5`}>
                        {detailIndex + 1}
                      </Badge>
                      <p className="text-sm text-gray-700">{detail}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Poin Penting */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-gray-900 text-center">
          📚 Poin Penting yang Harus Diingat
        </h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          {poinPenting.map((poin, index) => (
            <Card key={index} className="bg-gradient-to-br from-gray-50 to-gray-100">
              <CardHeader>
                <CardTitle className="text-lg">{poin.judul}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {poin.konten.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Contoh Percakapan Lengkap */}
      <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-6 w-6" />
            💬 Contoh Percakapan Lengkap
          </CardTitle>
          <CardDescription>
            Contoh dialog menggunakan semua pola yang telah dipelajari
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg border border-indigo-200">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Badge className="bg-blue-200 text-blue-800">A</Badge>
                  <div className="space-y-1">
                    <p className="font-mono text-sm">たなかさん、しゅみは なんですか？</p>
                    <p className="text-xs text-gray-600">Tanaka-san, shumi wa nan desu ka?</p>
                    <p className="text-xs text-gray-700">Tanaka, apa hobimu?</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Badge className="bg-green-200 text-green-800">B</Badge>
                  <div className="space-y-1">
                    <p className="font-mono text-sm">わたしの しゅみは すぽーつ です。まいしゅう さんかい します。</p>
                    <p className="text-xs text-gray-600">Watashi no shumi wa supootsu desu. Maishuu sankai shimasu.</p>
                    <p className="text-xs text-gray-700">Hobi saya olahraga. Setiap minggu 3 kali.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Badge className="bg-blue-200 text-blue-800">A</Badge>
                  <div className="space-y-1">
                    <p className="font-mono text-sm">すばらしい！らいしゅうの にちようび いっしょに しませんか？</p>
                    <p className="text-xs text-gray-600">Subarashii! Raishuu no nichiyoubi issho ni shimasen ka?</p>
                    <p className="text-xs text-gray-700">Hebat! Minggu depan mau bersama?</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Badge className="bg-green-200 text-green-800">B</Badge>
                  <div className="space-y-1">
                    <p className="font-mono text-sm">いいですね！にちようびの ごご は どうですか？</p>
                    <p className="text-xs text-gray-600">Ii desu ne! Nichiyoubi no gogo wa dou desu ka?</p>
                    <p className="text-xs text-gray-700">Bagus! Sore hari Minggu bagaimana?</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Badge className="bg-blue-200 text-blue-800">A</Badge>
                  <div className="space-y-1">
                    <p className="font-mono text-sm">べつに いいですよ。じゃ、にちようび の ごご に しましょう！</p>
                    <p className="text-xs text-gray-600">Betsuni ii desu yo. Ja, nichiyoubi no gogo ni shimashou!</p>
                    <p className="text-xs text-gray-700">Kapan saja boleh. Ya, ayo sore hari Minggu!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tips Selanjutnya */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardContent className="pt-6">
          <div className="text-center space-y-3">
            <Badge variant="secondary" className="bg-green-200 text-green-800">
              🚀 Langkah Selanjutnya
            </Badge>
            <div className="text-sm text-gray-700 space-y-2">
              <p>
                Setelah menguasai materi ini, Anda dapat melanjutkan ke:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-white p-3 rounded-lg border border-green-200">
                  <p className="font-medium">📖 Materi Berikutnya:</p>
                  <p className="text-xs text-gray-600">Makanan dan Minuman, Transportasi, atau Perjalanan</p>
                </div>
                <div className="bg-white p-3 rounded-lg border border-green-200">
                  <p className="font-medium">🎯 Latihan:</p>
                  <p className="text-xs text-gray-600">Praktikkan dengan teman atau tulis jurnal harian dalam bahasa Jepang</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}