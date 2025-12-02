'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Volume2 } from 'lucide-react';

const tabel1Data = [
  { kosakata: 'Olahraga', hiragana: 'すぽーつ', romaji: 'supootsu' },
  { kosakata: 'Membaca', hiragana: 'どくしょ', romaji: 'dokusho' },
  { kosakata: 'Belanja', hiragana: 'しょっぴんぐ/かいもの', romaji: 'shoppingu/kaimono' },
  { kosakata: 'Game', hiragana: 'げーむ', romaji: 'geemu' },
  { kosakata: 'Menari', hiragana: 'だんす', romaji: 'dansu' },
  { kosakata: 'Memasak', hiragana: 'りょうり', romaji: 'ryouri' },
  { kosakata: 'Bulu Tangkis', hiragana: 'ばどみんとん', romaji: 'badominton' },
  { kosakata: 'Sepak Bola', hiragana: 'さっか', romaji: 'sakka' },
  { kosakata: 'Ski', hiragana: 'すきー', romaji: 'sukii' },
  { kosakata: 'Hiking/Mendaki Gunung', hiragana: 'とざん', romaji: 'tozan' },
  { kosakata: 'Internetan', hiragana: 'いんたーねっと', romaji: 'intaanetto' },
  { kosakata: 'Game Online', hiragana: 'おんらいんげーむ', romaji: 'onrain geemu' },
  { kosakata: 'Tenis', hiragana: 'てにす', romaji: 'tenisu' },
  { kosakata: 'Jalan-jalan', hiragana: 'さんぽ', romaji: 'sanpo' },
  { kosakata: 'Basket', hiragana: 'ばすけっとぼーる', romaji: 'basukettobooru' },
  { kosakata: 'Voli', hiragana: 'ばれーぼーる', romaji: 'bareebooru' },
  { kosakata: 'Golf', hiragana: 'ごるふ', romaji: 'gorufu' }
];

const tabel2Data = [
  { aktivitas: 'Menyanyi', hiragana: 'うたを うたう', romaji: 'uta o utau', arti: 'menyanyi' },
  { aktivitas: 'Bepergian/Wisata', hiragana: 'りょこうを する', romaji: 'ryokou o suru', arti: 'bepergian/berwisata' },
  { aktivitas: 'Menonton TV', hiragana: 'テレビを みる', romaji: 'terebi o miru', arti: 'menonton TV' },
  { aktivitas: 'Mendengarkan musik', hiragana: 'おんがくを きく', romaji: 'ongaku o kiku', arti: 'mendengarkan musik' },
  { aktivitas: 'Memainkan organ', hiragana: 'オルガンを ひく', romaji: 'orugan o hiku', arti: 'memainkan organ' },
  { aktivitas: 'Membaca komik', hiragana: 'まんがを よむ', romaji: 'manga o yomu', arti: 'membaca komik' },
  { aktivitas: 'Memancing', hiragana: 'つりする', romaji: 'tsuri suru', arti: 'memancing' },
  { aktivitas: 'Berolahraga', hiragana: 'すぽーつを する', romaji: 'supootsu o suru', arti: 'berolahraga' },
  { aktivitas: 'Menonton olahraga', hiragana: 'すぽーつを みる', romaji: 'supootsu o miru', arti: 'menonton olahraga' },
  { aktivitas: 'Menggambar komik', hiragana: 'まんがを かく', romaji: 'manga o kaku', arti: 'menggambar komik' },
  { aktivitas: 'Mengoleksi barang anime', hiragana: 'あにめの ぐずを あつめる', romaji: 'anime no guzu o atsumeru', arti: 'mengoleksi barang anime' },
  { aktivitas: 'Membuat kue', hiragana: 'おかしを つくる', romaji: 'okashi o tsukuru', arti: 'membuat kue/makanan ringan' },
  { aktivitas: 'Melipat origami', hiragana: 'おりがみを おる', romaji: 'origami o oru', arti: 'melipat origami' },
  { aktivitas: 'Memasak', hiragana: 'りょうりを する', romaji: 'ryouri o suru', arti: 'memasak' },
  { aktivitas: 'Cosplay', hiragana: 'コスプレを する', romaji: 'kosupure o suru', arti: 'cosplay (berkostum karakter)' }
];

const tabel3Data = [
  { kosakata: 'Kue', hiragana: 'けーき', romaji: 'keeki' },
  { kosakata: 'Roti', hiragana: 'ぱん', romaji: 'pan' },
  { kosakata: 'Memotret', hiragana: 'しゃしんを とる', romaji: 'shashin o toru' },
  { kosakata: 'Menggambar', hiragana: 'えを かく', romaji: 'e o kaku' },
  { kosakata: 'Menonton film/drama', hiragana: 'えいがを みる', romaji: 'eiga o miru' },
  { kosakata: 'Main SNS', hiragana: 'えすえぬえすを する', romaji: 'esuenu-esu o suru' }
];

export default function KosakataHobi() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          しゅみ / Shumi - Hobi
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Pelajari kosakata hobi dalam bahasa Jepang untuk berbagai aktivitas yang menyenangkan
        </p>
      </div>

      <Tabs defaultValue="tabel1" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tabel1">Kata Benda</TabsTrigger>
          <TabsTrigger value="tabel2">Kata Kerja</TabsTrigger>
          <TabsTrigger value="tabel3">Kosakata Pendukung</TabsTrigger>
        </TabsList>

        <TabsContent value="tabel1" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Tabel 1: Kata Benda Hobi
              </CardTitle>
              <CardDescription>
                Daftar kosakata benda untuk berbagai jenis hobi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Kosakata
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Hiragana/Katakana
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Romaji
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tabel1Data.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900">
                          {item.kosakata}
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700">
                          <span className="bg-blue-50 px-2 py-1 rounded text-blue-800 font-mono">
                            {item.hiragana}
                          </span>
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-sm text-gray-600 italic">
                          {item.romaji}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tabel2" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Tabel 2: Kata Kerja Aktivitas Hobi
              </CardTitle>
              <CardDescription>
                Daftar kata kerja untuk berbagai aktivitas hobi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Aktivitas
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Hiragana/Katakana
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Romaji
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Arti
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tabel2Data.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900">
                          {item.aktivitas}
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700">
                          <span className="bg-green-50 px-2 py-1 rounded text-green-800 font-mono">
                            {item.hiragana}
                          </span>
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-sm text-gray-600 italic">
                          {item.romaji}
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700">
                          {item.arti}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tabel3" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Tabel 3: Kosakata Pendukung Terkait Hobi
              </CardTitle>
              <CardDescription>
                Kosakata tambahan yang sering digunakan dalam konteks hobi
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Kosakata
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Hiragana/Katakana
                      </th>
                      <th className="border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                        Romaji
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {tabel3Data.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900">
                          {item.kosakata}
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700">
                          <span className="bg-purple-50 px-2 py-1 rounded text-purple-800 font-mono">
                            {item.hiragana}
                          </span>
                        </td>
                        <td className="border border-gray-200 px-4 py-3 text-sm text-gray-600 italic">
                          {item.romaji}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Catatan Penting */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Badge variant="secondary" className="bg-yellow-200 text-yellow-800">
              Catatan
            </Badge>
            <div className="text-sm text-gray-700">
              <p>
                Kata "ひくい" (hikui) pada materi asli berarti "rendah". Kemungkinan terjadi kesalahan penulisan, 
                dan maksudnya adalah "とざん" (tozan) untuk "hiking/mendaki gunung".
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}