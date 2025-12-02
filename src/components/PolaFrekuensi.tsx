'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, Info } from 'lucide-react';

const tabelFrekuensiData = [
  { frekuensi: 'Satu kali', hiragana: 'いっかい', romaji: 'ikkai', arti: 'satu kali' },
  { frekuensi: 'Empat kali', hiragana: 'よんかい', romaji: 'yonkai', arti: 'empat kali' },
  { frekuensi: 'Setiap hari', hiragana: 'まいにち', romaji: 'mainichi', arti: 'setiap hari' },
  { frekuensi: 'Setiap minggu', hiragana: 'まいしゅう', romaji: 'maishuu', arti: 'setiap minggu' },
  { frekuensi: 'Setiap bulan', hiragana: 'まいつき', romaji: 'maitsuki', arti: 'setiap bulan' },
  { frekuensi: 'Setiap tahun', hiragana: 'まいねん', romaji: 'mainen', arti: 'setiap tahun' }
];

const tabelWaktuData = [
  { satuan: 'Satu hari', hiragana: 'いちにち', romaji: 'ichinichi' },
  { satuan: 'Satu minggu', hiragana: 'いっしゅうかん', romaji: 'isshuukan' },
  { satuan: 'Satu bulan', hiragana: 'いっかげつ', romaji: 'ikkagetsu' },
  { satuan: 'Satu tahun', hiragana: 'いちねん', romaji: 'ichinen' }
];

const contohKalimat = [
  {
    jepang: 'いっしゅうかん に よんかい すぽーつ を します。',
    romaji: 'Isshuukan ni yonkai supootsu o shimasu.',
    indonesia: 'Saya berolahraga empat kali dalam seminggu.'
  },
  {
    jepang: 'まいにち さんぽ を します。',
    romaji: 'Mainichi sanpo o shimasu.',
    indonesia: 'Saya jalan-jalan setiap hari.'
  },
  {
    jepang: 'まいつき いっかい えいが を みます。',
    romaji: 'Maitsuki ikkai eiga o mimasu.',
    indonesia: 'Saya menonton film satu kali setiap bulan.'
  }
];

export default function PolaFrekuensi() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Pola Frekuensi Kegiatan
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Pelajari cara menyatakan seberapa sering melakukan hobi dalam bahasa Jepang
        </p>
      </div>

      {/* Pola Utama */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Calendar className="h-6 w-6 text-green-600" />
            Pola 4: Menyatakan Frekuensi Kegiatan
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          <div className="bg-white border-2 border-green-200 rounded-lg p-6">
            <div className="text-center space-y-4">
              <div className="space-y-2">
                <h4 className="text-lg font-semibold text-gray-800">Pola Kalimat:</h4>
                <div className="bg-green-50 px-4 py-3 rounded-lg">
                  <p className="text-xl font-bold text-green-800 font-mono">
                    [waktu] ni [frekuensi] [kegiatan] o shimasu.
                  </p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-50 p-3 rounded">
                  <p className="font-semibold text-gray-700 mb-1">Hiragana:</p>
                  <p className="font-mono text-gray-800">
                    [時間] に [頻度] [活動] を します。
                  </p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <p className="font-semibold text-gray-700 mb-1">Romaji:</p>
                  <p className="font-mono text-gray-800 italic">
                    [Jikan] ni [hindo] [katsudou] o shimasu.
                  </p>
                </div>
              </div>
              
              <div className="bg-green-50 px-4 py-2 rounded-lg">
                <p className="text-green-800 font-medium">
                  [Dalam] [waktu] [frekuensi] [kegiatan] [saya lakukan]
                </p>
              </div>
            </div>
          </div>

          {/* Penjelasan */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Badge variant="secondary" className="bg-yellow-200 text-yellow-800 mt-1">
                Penjelasan
              </Badge>
              <div className="text-gray-700 space-y-2">
                <p>
                  Menyatakan seberapa sering suatu kegiatan dilakukan dalam jangka waktu tertentu.
                </p>
                <p>
                  <strong>"Mai" (まい)</strong> artinya "setiap". Partikel <strong>"ni" (に)</strong> di sini menunjukkan "dalam" atau "per" jangka waktu.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabel Frekuensi dan Waktu */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Tabel Kosakata Frekuensi
            </CardTitle>
            <CardDescription>
              Kata-kata untuk menyatakan frekuensi kegiatan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-200 px-3 py-2 text-left text-xs font-semibold text-gray-900">
                      Frekuensi
                    </th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-xs font-semibold text-gray-900">
                      Hiragana
                    </th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-xs font-semibold text-gray-900">
                      Romaji
                    </th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-xs font-semibold text-gray-900">
                      Arti
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tabelFrekuensiData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-200 px-3 py-2 text-sm font-medium text-gray-900">
                        {item.frekuensi}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-sm">
                        <span className="bg-blue-50 px-2 py-1 rounded text-blue-800 font-mono text-xs">
                          {item.hiragana}
                        </span>
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-sm text-gray-600 italic">
                        {item.romaji}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-sm text-gray-700">
                        {item.arti}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Tabel Satuan Waktu Dasar
            </CardTitle>
            <CardDescription>
              Satuan waktu yang digunakan dalam pola frekuensi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-200 px-3 py-2 text-left text-xs font-semibold text-gray-900">
                      Satuan Waktu
                    </th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-xs font-semibold text-gray-900">
                      Hiragana
                    </th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-xs font-semibold text-gray-900">
                      Romaji
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tabelWaktuData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-200 px-3 py-2 text-sm font-medium text-gray-900">
                        {item.satuan}
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-sm">
                        <span className="bg-green-50 px-2 py-1 rounded text-green-800 font-mono text-xs">
                          {item.hiragana}
                        </span>
                      </td>
                      <td className="border border-gray-200 px-3 py-2 text-sm text-gray-600 italic">
                        {item.romaji}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contoh Kalimat */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Contoh Penggunaan
          </CardTitle>
          <CardDescription>
            Contoh kalimat menggunakan pola frekuensi
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {contohKalimat.map((contoh, index) => (
              <Card key={index} className="bg-gray-50 border-gray-200">
                <CardContent className="p-4 space-y-3">
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <Badge variant="outline" className="text-xs w-fit">
                        Bahasa Jepang
                      </Badge>
                      <p className="font-mono text-lg text-gray-800">
                        {contoh.jepang}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <Badge variant="outline" className="text-xs w-fit">
                        Romaji
                      </Badge>
                      <p className="font-mono text-sm text-gray-600 italic">
                        {contoh.romaji}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <Badge variant="outline" className="text-xs w-fit">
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
        </CardContent>
      </Card>

      {/* Tips Tambahan */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="text-center space-y-3">
            <Badge variant="secondary" className="bg-blue-200 text-blue-800">
              💡 Tips Tambahan
            </Badge>
            <div className="text-sm text-gray-700 space-y-2">
              <p>
                <strong>Kai (かい)</strong> = counter untuk hitungan/frekuensi
              </p>
              <p>
                <strong>Mai (まい)</strong> = setiap (prefix)
              </p>
              <p>
                <strong>Ni (に)</strong> = partikel untuk "dalam" atau "per"
              </p>
              <p>
                Contoh: <strong>Isshuukan ni yonkai</strong> = 4 kali dalam seminggu
              </p>
              <p>
                Contoh: <strong>Mainichi</strong> = setiap hari
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}