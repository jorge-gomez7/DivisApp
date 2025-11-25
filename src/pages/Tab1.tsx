import { IonButton, IonContent, IonHeader, IonIcon, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { arrowForward } from 'ionicons/icons';
import './Tab1.css';

const Tab1: React.FC = () => {
  const history = useHistory();

  const navigateToTab2 = () => {
    history.push('/tab2');
  };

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
            <IonTitle size="large">DivisApp 17002086</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div className="tab1-container">
          <div className="welcome-card">
            <h1>Convierte Quetzales a Dólares de forma rápida y sencilla</h1>
            <IonButton 
              expand="block" 
              size="large" 
              onClick={navigateToTab2}
              className="navigate-button"
            >
              Ir al Conversor
              <IonIcon icon={arrowForward} slot="end" />
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
