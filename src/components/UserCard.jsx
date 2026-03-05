import { Card, Tag, Typography } from "antd";


const { Text, Title } = Typography;

const UserCard = ({user , status}) => {
  return (
    <Card
        title={<Title level={3}>{user.name}</Title>}
        style={{ width: 300, margin: '20px' }}
        extra={status &&  <Tag color="green">Active</Tag>}
        cover={
            <img src={user.img} alt={user.name} />
        }
    >
        <Text style={{fontSize: 24}} strong>Возраст:</Text> <Text style={{fontSize: 24, color: 'green'}}>{user.age}</Text><br />
        <Text style={{fontSize: 24}} strong>Город:</Text> <Text style={{fontSize: 24, opacity:0.7}}>{user.city}</Text>
    </Card>
  )
}

export default UserCard