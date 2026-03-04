import AsciiBox from "@/components/ui/AsciiBox";
import BbsPost from "@/components/ui/BbsPost";

export default function About() {
  return (
    <section>
      <AsciiBox title="スレッド / THREAD" variant="double">
        <div className="mb-4">
          <p className="text-bbs-dim text-xs mb-1">
            板名：しょぼーん板 &nbsp;|&nbsp; スレッド No.1
          </p>
          <p className="text-bbs-accent text-sm font-bold">
            (´・ω・`) しょぼーんについて語るスレ
          </p>
          <p className="text-bbs-dim text-xs">
            [ Thread about Shobon ]
          </p>
        </div>

        <div className="space-y-0">
          <BbsPost
            number={1}
            name="名無しさん"
            date="2003/01/15(水) 08:42:35"
            id="X3kP9mQw"
            isOp
            body={
              <>
                みんなに聞きたいんだけど、{" "}
                <span className="text-bbs-shobon">(´・ω・`)</span>{" "}
                ってどこから来たの？
                <br />
                <span className="text-bbs-dim text-xs">
                  [ Does anyone know where this face came from? ]
                </span>
              </>
            }
          />

          <BbsPost
            number={2}
            name="名無しさん"
            date="2003/01/15(水) 09:01:12"
            id="mR7TqLnX"
            body={
              <>
                2chで生まれたんだよ。「しょぼん」って言葉から来てる。
                <br />
                しょんぼりの略みたいなもの — 元気がない、がっかりした気持ちのことね。
                <br />
                <span className="text-bbs-dim text-xs">
                  [ It was born on 2channel. Comes from the word "shobon" — short for shonbori, meaning dispirited or downhearted. ]
                </span>
              </>
            }
          />

          <BbsPost
            number={3}
            name="名無しさん"
            date="2003/01/15(水) 09:14:55"
            id="hK2sBvWp"
            body={
              <>
                あの{" "}
                <span className="text-bbs-shobon">ω</span>{" "}
                がいいんだよな。口が「ω」になってるから猫みたいで、
                なんか憎めない。悲しいのに可愛い。
                <br />
                <span className="text-bbs-dim text-xs">
                  [ That ω mouth is the key. It looks like a cat, which makes it endearing. Sad but somehow cute. ]
                </span>
              </>
            }
          />

          <BbsPost
            number={4}
            name="名無しさん"
            date="2003/01/15(水) 10:03:44"
            id="nF9wYzQc"
            body={
              <>
                日本語入力で「shobon」って打つと{" "}
                <span className="text-bbs-shobon">(´・ω・｀)ｼｮﾎﾞｰﾝ</span>{" "}
                って変換候補に出てくるんだよ。
                Windows 10のIMEにも収録されてるらしい。本物の文化遺産だな。
                <br />
                <span className="text-bbs-dim text-xs">
                  [ Type "shobon" in Japanese IME and it comes up as a conversion candidate — even in Windows 10. A true cultural artifact. ]
                </span>
              </>
            }
          />

          <BbsPost
            number={5}
            name="名無しさん"
            date="2003/01/15(水) 10:31:08"
            id="pL4dRmVk"
            body={
              <>
                「一日一回ショボーン」ってキャッチフレーズがあってさ。
                毎日ちょっとだけ落ち込むのは普通のことだって。
                <span className="text-bbs-shobon">(´・ω・`)</span> は
                そういう感情の代弁者だよな。
                <br />
                <span className="text-bbs-dim text-xs">
                  [ There's a catchphrase: "Shobon once a day." Feeling a little sad is just part of life.
                  Shobon speaks for that feeling. ]
                </span>
              </>
            }
          />

          <BbsPost
            number={6}
            name="名無しさん"
            date="2003/01/15(水) 11:02:33"
            id="qZ8xNbTe"
            body={
              <>
                <span className="text-bbs-accent">
                  このAAは永遠に生きる
                </span>
                <br />
                <span className="text-bbs-shobon text-lg">(´・ω・`)</span>
                <br />
                <span className="text-bbs-dim text-xs">
                  [ This emoticon lives forever. ]
                </span>
              </>
            }
          />
        </div>
      </AsciiBox>
    </section>
  );
}
