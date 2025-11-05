"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Sitemap from "@/components/Sitemap";
import { useParams } from "next/navigation";

const baseurl = process.env.NEXT_PUBLIC_API_BASE_URL;

function TopPage() {
  const { id } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("userID", id);
  }, [id]);

  useEffect(() => {
    getUserData(id);
  }, [id]);

  const getUserData = async (id) => {
    setLoading(true);
    setError("");

    try {
      const res = await axios.get(`${baseurl}/api/user-products/${id}`);
      const items = res.data?.products || [];

      setProducts(items);
    } catch (err) {
      console.error("Error fetching products:", err);
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "製品データを取得できませんでした。";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="product">
        <section className="top">
          <div className="top-img">
            <img src="/assets/images/top-img.png" alt="" />
            <img src="/assets/images/top-img02.png" className="sp" alt="" />
          </div>
          <img src="/assets/images/logo.svg" className="top-logo-img" alt="" />
          <p className="top-text1">
            ロイヤルジャパン
            <br />
            公式オンラインショッピング
          </p>
          <p className="top-text2">愛の証を超濃厚に、超濃密に</p>
          <p className="top-text3">ふたりだけの夜をもっと愉しむために</p>
        </section>

        {/* ========== Loading / Error / Empty States ========== */}
        {loading && (
          <div className="spinner-container">
            <div className="spinner"></div>
            <p>読み込み中...</p>
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            style={{ color: "crimson", padding: "2rem", textAlign: "center" }}
          >
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div style={{ padding: "2rem", textAlign: "center" }}>
            <p>現在、商品はありません。</p>
          </div>
        )}
        {/* ================================================== */}

        {!loading && !error && products.length > 0 && (
          <section className="list">
            <div className="list-title">全ての商品</div>
            <div className="contain">
              {products.map((item, index) => (
                <div className="list-item" key={index}>
                  <div className="list-item-thumb">
                    <img src={item.image} alt="" />
                  </div>
                  <h3 className="list-item-title">{item.title}</h3>
                  <div className="list-item-package">{item.package}</div>
                  <p className="list-item-content">{item.description}</p>
                  <div className="list-item-price">
                    <div className="wrap">
                      <div className="list-item-price-title">特別限定価格</div>
                      <p>
                        {parseInt(item.price_sell)
                          .toLocaleString("en-US")
                          .toString()}{" "}
                        <span>(税込)</span>
                      </p>
                    </div>
                    <a href={`/products/${id}/${item.id}`}>今すぐ購入する</a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ======= Rest of static content ======= */}
        <section className="social">
          <div className="contain">
            <div className="social-part">
              <div className="social-left">
                <div className="social-title">
                  <p>Twitter</p>
                  <p>
                    <img src="/assets/images/icon-instagram.png" alt="" />
                    <span>Instagram</span>
                  </p>
                </div>
                <div className="social-left-title">
                  フォロー&投稿
                  <br />
                  プレゼントキャンペーン
                </div>
              </div>
              <div className="social-right">
                <img src="/assets/images/twitter-thumb.png" alt="" />
                <p>9,800円相当をプレゼント！</p>
              </div>
            </div>
            <div className="social-part">
              <div className="social-top">
                <div className="social-title">
                  <p>
                    <span>LINE</span>の
                    <br />
                    友達追加で
                  </p>
                </div>
                <div className="social-top-title">
                  <p>今すぐ使える</p>
                  <div className="social-top-perc">
                    ¥500 OFF
                    <br />
                    クーポンゲット!
                  </div>
                </div>
                <a href="" className="line-btn">
                  <img src="/assets/images/line.png" alt="" />
                  <p>友だち追加はこちら</p>
                </a>
              </div>
              <div className="social-bottom">
                <p>最新情報やお得なクーポンをLINEでお届けします♫</p>
              </div>
            </div>
          </div>
        </section>

        <section className="others">
          <div className="contain">
            <div className="others-item">
              <div className="others-item-left">
                <img src="/assets/images/people-line-solid.svg" alt="" />
              </div>
              <div className="others-item-right">
                <h3 className="others-item-title">取扱について</h3>
                <p>
                  クレジットカード決済がご利用可能になりました。平素よりVITAMAX公式通販ショップをご利用頂き、誠に有難うございます。
                </p>
              </div>
            </div>
            <div className="others-item">
              <div className="others-item-left">
                <img src="/assets/images/cart-arrow-down-solid.svg" alt="" />
              </div>
              <div className="others-item-right">
                <h3 className="others-item-title">定期購入</h3>
                <p>
                  クレジットカード決済がご利用可能になりました。平素よりVITAMAX公式通販ショップをご利用頂き、誠に有難うございます。
                </p>
              </div>
            </div>
            <div className="others-item">
              <div className="others-item-left">
                <img src="/assets/images/headset-solid.svg" alt="" />
              </div>
              <div className="others-item-right">
                <h3 className="others-item-title">サポート</h3>
                <p>
                  クレジットカード決済がご利用可能になりました。平素よりVITAMAX公式通販ショップをご利用頂き、誠に有難うございます。
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
      <Sitemap />
      <style jsx>{`
        .spinner-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem;
          text-align: center;
        }
        .spinner {
          border: 6px solid #f3f3f3;
          border-top: 6px solid #c19a6b;
          border-radius: 50%;
          width: 60px;
          height: 60px;
          animation: spin 1s linear infinite;
          margin-bottom: 1rem;
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}

export default TopPage;
