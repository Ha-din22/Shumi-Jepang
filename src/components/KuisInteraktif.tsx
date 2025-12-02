'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, RotateCcw, Trophy, Brain } from 'lucide-react';

const kuisData = [
  {
    pertanyaan: "Apa arti dari 'しゅみは なんですか？' (Shumi wa nan desu ka?)",
    pilihan: [
      "Apa hobimu?",
      "Siapa nama kamu?",
      "Dimana kamu tinggal?",
      "Kapan kamu lahir?"
    ],
    jawabanBenar: 0,
    penjelasan: "'Shumi wa nan desu ka?' adalah pola untuk menanyakan hobi seseorang."
  },
  {
    pertanyaan: "Bagaimana mengatakan 'Hobi saya adalah membaca' dalam bahasa Jepang?",
    pilihan: [
      "Watashi wa dokusho desu",
      "Watashi no shumi wa dokusho desu",
      "Dokusho o shimasu",
      "Shumi wa dokusho desu"
    ],
    jawabanBenar: 1,
    penjelasan: "Pola yang benar adalah '[Watashi] no shumi wa [hobi] desu' untuk menyatakan hobi."
  },
  {
    pertanyaan: "Apa arti dari 'まいにち' (mainichi)?",
    pilihan: [
      "Setiap minggu",
      "Setiap bulan",
      "Setiap hari",
      "Setiap tahun"
    ],
    jawabanBenar: 2,
    penjelasan: "'Mainichi' berarti setiap hari. 'Mai' adalah prefix untuk 'setiap'."
  },
  {
    pertanyaan: "Bagaimana cara mengajak orang berolahraga bersama secara sopan?",
    pilihan: [
      "Supootsu o shimasu ka?",
      "Supootsu o shimasen ka?",
      "Supootsu o shite kudasai",
      "Supootsu o shite"
    ],
    jawabanBenar: 1,
    penjelasan: "'~masen ka?' adalah bentuk ajakan yang sopan dalam bahasa Jepang."
  },
  {
    pertanyaan: "Apa arti dari 'いっしゅうかん に よんかい' (isshuukan ni yonkai)?",
    pilihan: [
      "Empat minggu sekali",
      "Satu kali dalam empat minggu",
      "Empat kali dalam seminggu",
      "Setiap minggu empat kali"
    ],
    jawabanBenar: 2,
    penjelasan: "'Isshuukan ni yonkai' berarti empat kali dalam seminggu (isshuukan = seminggu, yonkai = empat kali)."
  },
  {
    pertanyaan: "Partikel apa yang menunjukkan kepemilikan dalam bahasa Jepang?",
    pilihan: [
      "は (wa)",
      "が (ga)",
      "の (no)",
      "を (o)"
    ],
    jawabanBenar: 2,
    penjelasan: "Partikel 'no' (の) menunjukkan kepemilikan, seperti dalam 'watashi no shumi' (hobi saya)."
  },
  {
    pertanyaan: "Bagaimana menanggapi usulan waktu dengan setuju?",
    pilihan: [
      "Sumimasen, chotto...",
      "Daijoubu desu",
      "Iie, dekimasen",
      "Wakarimasen"
    ],
    jawabanBenar: 1,
    penjelasan: "'Daijoubu desu' berarti 'boleh/tidak apa-apa' adalah tanggapan setuju."
  },
  {
    pertanyaan: "Apa arti dari 'コスプレを する' (kosupure o suru)?",
    pilihan: [
      "Bermain game",
      "Membaca komik",
      "Cosplay",
      "Memasak"
    ],
    jawabanBenar: 2,
    penjelasan: "'Kosupure o suru' berarti melakukan cosplay (berkostum karakter)."
  }
];

export default function KuisInteraktif() {
  const [soalAktif, setSoalAktif] = useState(0);
  const [jawaban, setJawaban] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedJawaban, setSelectedJawaban] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentSoal = kuisData[soalAktif];
  const progress = ((soalAktif + 1) / kuisData.length) * 100;

  const handleJawaban = (index: number) => {
    setSelectedJawaban(index);
    setShowExplanation(true);
    
    const newJawaban = [...jawaban];
    newJawaban[soalAktif] = index;
    setJawaban(newJawaban);
  };

  const nextSoal = () => {
    if (soalAktif < kuisData.length - 1) {
      setSoalAktif(soalAktif + 1);
      setSelectedJawaban(null);
      setShowExplanation(false);
    } else {
      setShowResult(true);
    }
  };

  const resetKuis = () => {
    setSoalAktif(0);
    setJawaban([]);
    setShowResult(false);
    setSelectedJawaban(null);
    setShowExplanation(false);
  };

  const hitungSkor = () => {
    return jawaban.filter((j, index) => j === kuisData[index].jawabanBenar).length;
  };

  if (showResult) {
    const skor = hitungSkor();
    const persentase = (skor / kuisData.length) * 100;

    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl">
            <Trophy className="h-8 w-8 text-yellow-500" />
            Hasil Kuis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className="text-6xl font-bold text-blue-600">
              {skor}/{kuisData.length}
            </div>
            <div className="text-xl text-gray-700">
              Skor: {persentase.toFixed(0)}%
            </div>
            
            {persentase >= 80 && (
              <Badge className="bg-green-500 text-white text-lg px-4 py-2">
                🎉 Luar Biasa!
              </Badge>
            )}
            {persentase >= 60 && persentase < 80 && (
              <Badge className="bg-yellow-500 text-white text-lg px-4 py-2">
                👍 Bagus!
              </Badge>
            )}
            {persentase < 60 && (
              <Badge className="bg-orange-500 text-white text-lg px-4 py-2">
                📚 Terus Belajar!
              </Badge>
            )}
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-gray-800">Review Jawaban:</h3>
            {kuisData.map((soal, index) => {
              const isBenar = jawaban[index] === soal.jawabanBenar;
              return (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  {isBenar ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                  <span className="text-sm text-gray-700">
                    Soal {index + 1}: {isBenar ? 'Benar' : 'Salah'}
                  </span>
                </div>
              );
            })}
          </div>

          <Button onClick={resetKuis} className="w-full">
            <RotateCcw className="h-4 w-4 mr-2" />
            Ulangi Kuis
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            Kuis Interaktif
          </CardTitle>
          <Badge variant="outline">
            {soalAktif + 1} / {kuisData.length}
          </Badge>
        </div>
        <CardDescription>
          Tes pemahamanmu tentang hobi dan frekuensi kegiatan dalam bahasa Jepang
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <Progress value={progress} className="w-full" />
        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">
            {currentSoal.pertanyaan}
          </h3>
          
          <div className="space-y-3">
            {currentSoal.pilihan.map((pilihan, index) => {
              const isSelected = selectedJawaban === index;
              const isCorrect = index === currentSoal.jawabanBenar;
              const showCorrect = showExplanation && isCorrect;
              const showWrong = showExplanation && isSelected && !isCorrect;

              return (
                <Button
                  key={index}
                  variant={isSelected ? "default" : "outline"}
                  className={`w-full justify-start text-left h-auto p-4 ${
                    showCorrect ? 'bg-green-100 border-green-500 text-green-800' : ''
                  } ${
                    showWrong ? 'bg-red-100 border-red-500 text-red-800' : ''
                  }`}
                  onClick={() => !showExplanation && handleJawaban(index)}
                  disabled={showExplanation}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span>{pilihan}</span>
                    {showCorrect && <CheckCircle className="h-5 w-5 ml-auto" />}
                    {showWrong && <XCircle className="h-5 w-5 ml-auto" />}
                  </div>
                </Button>
              );
            })}
          </div>
          
          {showExplanation && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-2">Penjelasan:</h4>
              <p className="text-sm text-blue-700">{currentSoal.penjelasan}</p>
            </div>
          )}
        </div>
        
        {showExplanation && (
          <Button onClick={nextSoal} className="w-full">
            {soalAktif < kuisData.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil'}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}