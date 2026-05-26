import { Actions } from '../../components/actions';
import { ListProducts } from '../../components/list-products';
import { UploadFile } from '../../components/upload-file';

import { useAppSelector } from '../../redux/store';
import { useNavigate } from 'react-router-dom';

import { Button } from 'antd';

import './style.scss';

const Main = () => {
  const { catalogs } = useAppSelector(
    (store) => store.data
  );

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <>
      <div className="main-header">
        <Button danger onClick={handleLogout}>
          Выйти
        </Button>
      </div>

      {catalogs.length ? (
        <div className="wrapper-main">
          <Actions />
          <ListProducts />
        </div>
      ) : (
        <UploadFile />
      )}
    </>
  );
};

export default Main;