
import LoginVideo from '../../assets/Videos/LoginVideo.mp4'


const AuthVideo = () => {
  return (
    <div className="fixed inset-y-0 right-0 hidden w-1/2 overflow-hidden sm:block">
          <video
            src={LoginVideo}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
  )
}

export default AuthVideo
