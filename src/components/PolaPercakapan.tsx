'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Users, Clock, ThumbsUp, ThumbsDown } from 'lucide-react';

const polaPercakapanData = [
  {
    id: 'pola5',
    judul: 'Pola 5: Mengajak Melakukan Hobi Bersama',
    pola: '[nama] san, [hobi] o shimasen ka?',
    hiragana: '[nama] さん、[hobi] を しませんか？',
    romaji: '[Nama] san, [hobi] o shimasen ka?',
    arti: '[Nama], mau [hobi] bersama?',
    penjelasan: 'Digunakan untuk mengajak seseorang melakukan suatu aktivitas bersama. Bentuk "~masen ka?" adalah bentuk ajakan yang sopan.',
    contoh: [
      {
        jepang: 'ラファエルさん、すぽーつを しませんか？',
        romaji: 'Rafael-san, supootsu o shimasen ka?',
        indonesia: 'Rafael, mau berolahraga bersama?'
      }
    ],
    tanggapan: [
      {
        tipe: 'setuju',
        jepang: 'いいですね。しましょう。',
        romaji: 'Ii desu ne. Shimashou.',
        indonesia: 'Bagus ya. Ayo lakukan.',
        penjelasan: 'Tanggapan positif/menerima ajakan'
      }
    ]
  },
  {
    id: 'pola6',
    judul: 'Pola 6: Menanyakan Waktu yang Tepat',
    pola: 'Itsuka ii desu ka?',
    hiragana: 'いつ が いいですか？',
    romaji: 'Itsu ga ii desu ka?',
    arti: 'Kapan baiknya?',
    penjelasan: 'Menanyakan waktu yang baik atau cocok untuk melakukan kegiatan.',
    contoh: [
      {
        jepang: 'いつ が いいですか？',
        romaji: 'Itsu ga ii desu ka?',
        indonesia: 'Kapan baiknya?'
      }
    ]
  },
  {
    id: 'pola7',
    judul: 'Pola 7: Menyarankan atau Menawarkan Waktu Tertentu',
    pola: '[waktu] wa dou desu ka?',
    hiragana: '[時間] は どうですか？',
    romaji: '[Jikan] wa dou desu ka?',
    arti: 'Bagaimana dengan [waktu]?',
    penjelasan: 'Menanyakan pendapat atau kesediaan lawan bicara terhadap waktu yang diusulkan.',
    contoh: [
      {
        jepang: 'らいしゅうの にちようび は どうですか？',
        romaji: 'Raishuu no nichiyoubi wa dou desu ka?',
        indonesia: 'Bagaimana dengan Minggu depan?'
      },
      {
        jepang: 'にちようびの ごぜん ろくじ は？',
        romaji: 'Nichiyoubi no gozen rokuji wa?',
        indonesia: 'Jam 6 pagi hari Minggu, bagaimana?'
      }
    ]
  },
  {
    id: 'pola8',
    judul: 'Pola 8: Menanggapi Usulan (Percakapan)',
    penjelasan: 'Berbagai cara menanggapi usulan waktu atau ajakan.',
    tanggapanPositif: [
      {
        jepang: 'じゃ、にちようび は？',
        romaji: 'Ja, nichiyoubi wa?',
        indonesia: 'Kalau begitu, hari Minggu gimana?',
        keterangan: 'Menyetujui dengan alternatif'
      },
      {
        jepang: 'べつに いいですよ。',
        romaji: 'Betsuni ii desu yo.',
        indonesia: 'Kapan saja boleh (tidak masalah).',
        keterangan: 'Sangat fleksibel'
      },
      {
        jepang: 'だいじょうぶです。',
        romaji: 'Daijoubu desu.',
        indonesia: 'Boleh/tidak apa-apa.',
        keterangan: 'Menyetujui'
      }
    ],
    tanggapanNegatif: [
      {
        jepang: 'すみません、ちょっと…',
        romaji: 'Sumimasen, chotto…',
        indonesia: 'Maaf, agak… (sulit/tidak bisa).',
        keterangan: 'Menolak dengan halus'
      }
    ]
  }
];

export default function PolaPercakapan() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Pola Percakapan
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Pelajari pola percakapan untuk mengajak, menanyakan waktu, dan menanggapi usulan dalam bahasa Jepang
        </p>
      </div>

      <div className="grid gap-8">
        {polaPercakapanData.map((pola) => (
          <Card key={pola.id} className="overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
              <CardTitle className="flex items-center gap-2 text-xl">
                <MessageCircle className="h-6 w-6 text-purple-600" />
                {pola.judul}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Pola Utama */}
              {pola.pola && (
                <div className="bg-white border-2 border-purple-200 rounded-lg p-6">
                  <div className="text-center space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-lg font-semibold text-gray-800">Pola Kalimat:</h4>
                      <div className="bg-purple-50 px-4 py-3 rounded-lg">
                        <p className="text-xl font-bold text-purple-800 font-mono">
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
                    
                    <div className="bg-purple-50 px-4 py-2 rounded-lg">
                      <p className="text-purple-800 font-medium">{pola.arti}</p>
                    </div>
                  </div>
                </div>
              )}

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
              {pola.contoh && (
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Users className="h-5 w-5" />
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
              )}

              {/* Tanggapan */}
              {pola.tanggapan && (
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <ThumbsUp className="h-5 w-5" />
                    Tanggapan:
                  </h4>
                  <div className="grid gap-4">
                    {pola.tanggapan.map((tanggapan, index) => (
                      <Card key={index} className="bg-green-50 border-green-200">
                        <CardContent className="p-4 space-y-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className="bg-green-200 text-green-800">
                              {tanggapan.tipe === 'setuju' ? '✓ Setuju' : 'Tanggapan'}
                            </Badge>
                            {tanggapan.penjelasan && (
                              <p className="text-sm text-gray-600">{tanggapan.penjelasan}</p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <div className="space-y-1">
                              <Badge variant="outline" className="text-xs w-fit">
                                Bahasa Jepang
                              </Badge>
                              <p className="font-mono text-lg text-gray-800">
                                {tanggapan.jepang}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <Badge variant="outline" className="text-xs w-fit">
                                Romaji
                              </Badge>
                              <p className="font-mono text-sm text-gray-600 italic">
                                {tanggapan.romaji}
                              </p>
                            </div>
                            <div className="space-y-1">
                              <Badge variant="outline" className="text-xs w-fit">
                                Arti
                              </Badge>
                              <p className="text-sm text-gray-700">
                                {tanggapan.indonesia}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Tanggapan Positif dan Negatif */}
              {pola.tanggapanPositif && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <ThumbsUp className="h-5 w-5 text-green-600" />
                      Tanggapan Positif/Menerima:
                    </h4>
                    <div className="grid gap-4">
                      {pola.tanggapanPositif.map((tanggapan, index) => (
                        <Card key={index} className="bg-green-50 border-green-200">
                          <CardContent className="p-4 space-y-3">
                            <div className="space-y-2">
                              <div className="space-y-1">
                                <Badge variant="outline" className="text-xs w-fit">
                                  Bahasa Jepang
                                </Badge>
                                <p className="font-mono text-lg text-gray-800">
                                  {tanggapan.jepang}
                                </p>
                              </div>
                              <div className="space-y-1">
                                <Badge variant="outline" className="text-xs w-fit">
                                  Romaji
                                </Badge>
                                <p className="font-mono text-sm text-gray-600 italic">
                                  {tanggapan.romaji}
                                </p>
                              </div>
                              <div className="space-y-1">
                                <Badge variant="outline" className="text-xs w-fit">
                                  Arti
                                </Badge>
                                <p className="text-sm text-gray-700">
                                  {tanggapan.indonesia}
                                </p>
                              </div>
                              {tanggapan.keterangan && (
                                <div className="bg-green-100 px-3 py-1 rounded">
                                  <p className="text-xs text-green-800">
                                    💡 {tanggapan.keterangan}
                                  </p>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {pola.tanggapanNegatif && (
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <ThumbsDown className="h-5 w-5 text-red-600" />
                        Tanggapan Negatif/Menolak dengan Halus:
                      </h4>
                      <div className="grid gap-4">
                        {pola.tanggapanNegatif.map((tanggapan, index) => (
                          <Card key={index} className="bg-red-50 border-red-200">
                            <CardContent className="p-4 space-y-3">
                              <div className="space-y-2">
                                <div className="space-y-1">
                                  <Badge variant="outline" className="text-xs w-fit">
                                    Bahasa Jepang
                                  </Badge>
                                  <p className="font-mono text-lg text-gray-800">
                                    {tanggapan.jepang}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <Badge variant="outline" className="text-xs w-fit">
                                    Romaji
                                  </Badge>
                                  <p className="font-mono text-sm text-gray-600 italic">
                                    {tanggapan.romaji}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <Badge variant="outline" className="text-xs w-fit">
                                    Arti
                                  </Badge>
                                  <p className="text-sm text-gray-700">
                                    {tanggapan.indonesia}
                                  </p>
                                </div>
                                {tanggapan.keterangan && (
                                  <div className="bg-red-100 px-3 py-1 rounded">
                                    <p className="text-xs text-red-800">
                                      💡 {tanggapan.keterangan}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tips Tambahan */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardContent className="pt-6">
          <div className="text-center space-y-3">
            <Badge variant="secondary" className="bg-indigo-200 text-indigo-800">
              💡 Tips Percakapan
            </Badge>
            <div className="text-sm text-gray-700 space-y-2">
              <p>
                <strong>~masen ka?</strong> = ajakan sopan ("mau...?")
              </p>
              <p>
                <strong>~desu ka?</strong> = pertanyaan biasa
              </p>
              <p>
                <strong>Dou desu ka?</strong> = bagaimana menurutmu?
              </p>
              <p>
                <strong>Chotto...</strong> = "agak..." (cara menolak halus)
              </p>
              <p>
                <strong>San (さん)</strong> = gelar hormat untuk nama orang
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}