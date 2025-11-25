import { useState } from 'react';
import { 
  IonContent, 
  IonHeader, 
  IonIcon,
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/react';
import { swapHorizontal } from 'ionicons/icons';
import './Tab2.css';

const Tab2: React.FC = () => {
  const [quetzales, setQuetzales] = useState<string>('');
  const EXCHANGE_RATE = 8; // 8 Quetzales = 1 USD

  const calculateUSD = (): number => {
    const amount = parseFloat(quetzales);
    if (isNaN(amount) || amount < 0) return 0;
    return amount / EXCHANGE_RATE;
  };

  const usdAmount = calculateUSD();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>DivisApp 17002086</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Conversor de Divisas</IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <div className="converter-container">
          <IonCard className="main-card">
            <IonCardHeader>
              <IonCardTitle>Conversor GTQ → USD</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <div className="input-section">
                <IonItem className="currency-input">
                  <IonLabel position="stacked">Cantidad en Quetzales (GTQ)</IonLabel>
                  <IonInput
                    type="number"
                    value={quetzales}
                    placeholder="0.00"
                    onIonInput={(e) => setQuetzales(e.detail.value!)}
                    className="amount-input"
                  />
                </IonItem>
              </div>

              <div className="exchange-rate-info">
                <IonIcon icon={swapHorizontal} className="swap-icon" />
                <p>Tasa de cambio: 1 USD = {EXCHANGE_RATE} GTQ</p>
              </div>

              <div className="result-section">
                <IonCard className="result-card">
                  <IonCardContent>
                    <div className="result-label">Equivalente en Dólares (USD)</div>
                    <div className="result-amount">
                      ${usdAmount.toFixed(2)}
                    </div>
                  </IonCardContent>
                </IonCard>
              </div>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
