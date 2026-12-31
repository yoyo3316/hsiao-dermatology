"use client";
import { useState } from "react";
import { ArrowUpRight, Copy, Check, MapPin } from "lucide-react";
import { address, map } from "./data";
export const queue = "https://www.mainpi.com/query?i=3688";
const hours = [
  ["上午", "09:00–12:00", "11:45"],
  ["下午", "15:00–18:00", "17:45"],
  ["晚上", "18:00–21:00", "20:45"],
];
export function VisitTools() {
  const [status, set] = useState("");
  const [items, mark] = useState<string[]>([]);
  return (
    <section id="hours" className="timetable">
      <h3>一診看診時段</h3>
      <p>週一至週六看診，週日休診。已預約者請先到櫃檯報到。</p>
      <table>
        <thead>
          <tr>
            <th>時段</th>
            <th>看診時間</th>
            <th>預約最後報到</th>
          </tr>
        </thead>
        <tbody>
          {hours.map(([slot, time, limit]) => (
            <tr key={slot}>
              <th scope="row">{slot}</th>
              <td>{time}</td>
              <td>{limit}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        預約最後報到時間與現場掛號截止時間不同。當日名額及叫號請以現場為準，有疑問請致電
        06-2645955 轉 10。
      </p>
      <a className="pill" href={queue} target="_blank" rel="noreferrer">
        查看一診候診進度 <ArrowUpRight size={17} />
      </a>
      <h3>交通位置</h3>
      <p>{address}</p>
      <div className="flex flex-wrap gap-3 items-center">
        <a className="outline" href={map} target="_blank" rel="noreferrer">
          <MapPin size={17} />
          開啟地圖
        </a>
        <button
          className="outline"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(address);
              set("地址已複製");
            } catch {
              set("請選取上方地址複製");
            }
          }}
        >
          {status === "地址已複製" ? <Check size={17} /> : <Copy size={17} />}
          複製地址
        </button>
      </div>
      <div role="status">{status}</div>
      <h3>出發前清單</h3>
      <p>勾選紀錄只留在本頁，離開後不會儲存。</p>
      {[
        "確認當天門診與掛號方式",
        "帶好健保卡",
        "整理目前使用的藥物及希望詢問的問題",
      ].map((v) => (
        <label key={v}>
          <input
            type="checkbox"
            checked={items.includes(v)}
            onChange={(e) =>
              mark(
                e.target.checked ? [...items, v] : items.filter((a) => a !== v),
              )
            }
          />
          {v}
        </label>
      ))}
      <div className="mt-4 mb-8 flex justify-between">
        <span aria-live="polite">已準備 {items.length} / 3</span>
        <button onClick={() => mark([])}>清除勾選</button>
      </div>
    </section>
  );
}
